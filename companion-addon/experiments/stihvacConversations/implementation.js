ChromeUtils.defineESModuleGetters(this, {\n  ExtensionSupport: "resource:///modules/ExtensionSupport.sys.mjs",\n});\n\nvar stihvacConversations = class extends ExtensionCommon.ExtensionAPI {
  onStartup() {
    this.enabled = false;
    this.windowListenerRegistered = false;
    this.ensureListener();
  }

  onShutdown(isAppShutdown) {
    if (this.windowListenerRegistered) {
      ExtensionSupport.unregisterWindowListener(this.extensionId);
      this.windowListenerRegistered = false;
    }
    if (!isAppShutdown) {
      Services.obs.notifyObservers(null, "startupcache-invalidate");
    }
  }

  get extensionId() {
    return "stihvac-conversations-enhancer@corp.stihvac.com";
  }

  getAPI() {
    return {
      stihvacConversations: {
        setNewestFirst: (enabled) => {
          this.enabled = Boolean(enabled);
          this.updateAllWindows();
        },
      },
    };
  }

  ensureListener() {
    if (this.windowListenerRegistered) {
      return;
    }

    ExtensionSupport.registerWindowListener(this.extensionId, {
      chromeURLs: [
        "chrome://messenger/content/messenger.xhtml",
        "chrome://conversations/content/stubs/stubWrapper.xhtml"
      ],
      onLoadWindow: (win) => this.watchWindow(win)
    });
    this.windowListenerRegistered = true;
  }

  watchWindow(win) {
    const attach = (browser) => {
      if (!browser || browser._stihvacNewestFirstListener) {
        return;
      }
      const apply = () => {
        try {
          const doc = browser.contentDocument;
          if (!doc || !doc.documentURI.includes("stub.html")) {
            return;
          }
          const oldStyle = doc.getElementById("stihvac-newest-first-style");
          if (oldStyle) {
            oldStyle.remove();
          }
          if (!this.enabled) {
            return;
          }
          const style = doc.createElement("style");
          style.id = "stihvac-newest-first-style";
          style.textContent = [
            "ul#messageList {",
            "  display: flex !important;",
            "  flex-direction: column-reverse !important;",
            "}"
          ].join("\n");
          (doc.head || doc.documentElement).appendChild(style);
        } catch (error) {
          console.warn("STIHVAC Conversations Enhancer:", error);
        }
      };

      browser.addEventListener("load", apply, true);
      browser._stihvacNewestFirstListener = apply;
      apply();
    };

    const findAndAttach = () => {
      const browser = win.document.getElementById("multiMessageBrowser");
      if (browser) {
        attach(browser);
      }
    };

    findAndAttach();
    win.addEventListener("DOMContentLoaded", findAndAttach, { once: true });
  }

  updateAllWindows() {
    this.ensureListener();
    for (const win of Services.wm.getEnumerator(null)) {
      try {
        const browser = win.document?.getElementById("multiMessageBrowser");
        if (!browser) {
          continue;
        }
        const apply = browser._stihvacNewestFirstListener;
        if (apply) {
          apply();
        } else {
          this.watchWindow(win);
        }
      } catch (error) {
        console.warn("STIHVAC Conversations Enhancer:", error);
      }
    }
  }
};
