const DEFAULTS = { newestFirst: false };

async function applySetting() {
  const { newestFirst } = await browser.storage.local.get(DEFAULTS);
  await browser.stihvacConversations.setNewestFirst(Boolean(newestFirst));
}

browser.runtime.onStartup.addListener(() => {
  applySetting().catch(console.error);
});

browser.runtime.onInstalled.addListener((details) => {
  applySetting().catch(console.error);

  // Show the preference screen only on a fresh installation.
  // Do not interrupt users when the add-on is updated.
  if (details.reason === "install") {
    browser.runtime.openOptionsPage().catch(console.error);
  }
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.newestFirst) {
    applySetting().catch(console.error);
  }
});

applySetting().catch(console.error);
