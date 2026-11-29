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
      onLoadWindow: (win) => this.watchWindow(win),
    });
    this.windowListenerRegistered = true;
  }

  watchWindow(win) {
    if (!win || win.closed || win._stihvacConversationWindowObserver) {
      return;
    }

    const attach = (browser) => {
      if (!browser || browser._stihvacNewestFirstState) {
        return;
      }

      const state = { contentDocument: null, contentObserver: null };
      browser._stihvacNewestFirstState = state;

      const apply = () => {
        try {
          const doc = browser.contentDocument;
          if (!doc || !doc.documentElement) {
            return;
          }

          if (state.contentDocument !== doc) {
            state.contentObserver?.disconnect();
            state.contentDocument = doc;
            state.contentObserver = new MutationObserver(apply);
            state.contentObserver.observe(doc.documentElement, {
              childList: true,
              subtree: true,
            });
          }

          if (!doc.documentURI.includes("stub.html")) {
            return;
          }

          let style = doc.getElementById("stihvac-newest-first-style");
          if (!this.enabled) {
            style?.remove();
            return;
          }

          if (!style) {
            style = doc.createElement("style");
            style.id = "stihvac-newest-first-style";
            (doc.head || doc.documentElement).appendChild(style);
          }

          // The outer #messageList is a DIV; React renders the actual UL inside it.
          // Keep a fallback for builds where the UL itself is the message-list root.
          style.textContent = [
            "#messageList > ul { display: flex !important; flex-direction: column-reverse !important; }",
            "ul#messageList { display: flex !important; flex-direction: column-reverse !important; }",
          ].join("\\n");
        } catch (error) {
          console.warn("STIHVAC Conversations Enhancer:", error);
        }
      };

      browser.addEventListener("load", apply, true);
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

    // Conversations may create its browser after the main window has loaded.
    const observer = new MutationObserver(findAndAttach);
    observer.observe(win.document.documentElement, {
      childList: true,
      subtree: true,
    });
    win._stihvacConversationWindowObserver = observer;
    findAndAttach();
  }

  updateAllWindows() {
    this.ensureListener();
    for (const win of Services.wm.getEnumerator(null)) {
      this.watchWindow(win);
    }
  }
};
