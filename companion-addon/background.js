const DEFAULTS = { newestFirst: false };

async function applySetting() {
  const { newestFirst } = await browser.storage.local.get(DEFAULTS);
  await browser.stihvacConversations.setNewestFirst(Boolean(newestFirst));
}

browser.runtime.onStartup.addListener(applySetting);
browser.runtime.onInstalled.addListener(applySetting);
browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.newestFirst) {
    applySetting().catch(console.error);
  }
});

applySetting().catch(console.error);
