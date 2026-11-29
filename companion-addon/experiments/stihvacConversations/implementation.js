ChromeUtils.defineESModuleGetters(this, {
  ExtensionSupport: "resource:///modules/ExtensionSupport.sys.mjs",
});

var stihvacConversations = class extends ExtensionCommon.ExtensionAPI {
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
        "chrome://conversations/content/stubs/stubWrapper.xhtml",
      ],
      onLoadWindow: (win) => {
        this.watchWindow(win);
        win.addEventListener("load", () => this.watchWindow(win), { once: true });
      },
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

          doc.getElementById("stihvac-newest-first-style")?.remove();
          if (!this.enabled) {
            return;
          }

          const list = doc.getElementById("messageList");
          if (!list) {
            return;
          }

          const style = doc.createElement("style");
          style.id = "stihvac-newest-first-style";
          style.textContent =
            "#messageList > ul#messageList { display: flex !important; flex-direction: column-reverse !important; }";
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
      try {
        const browser = win.document?.getElementById("multiMessageBrowser");
        if (browser) {
          attach(browser);
        }
      } catch (error) {
        console.warn("STIHVAC Conversations Enhancer:", error);
      }
    };

    findAndAttach();
    win.addEventListener("DOMContentLoaded", findAndAttach, { once: true });
  }

  updateAllWindows() {
    this.ensureListener();
    for (const win of Services.wm.getEnumerator(null)) {
      this.watchWindow(win);
    }
  }
};
