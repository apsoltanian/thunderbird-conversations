const checkbox = document.getElementById("newestFirst");
const status = document.getElementById("status");

async function load() {
  const { newestFirst = false } = await browser.storage.local.get({ newestFirst: false });
  checkbox.checked = Boolean(newestFirst);
}

checkbox.addEventListener("change", async () => {
  await browser.storage.local.set({ newestFirst: checkbox.checked });
  status.textContent = "Saved";
  window.setTimeout(() => { status.textContent = ""; }, 1600);
});

load().catch((error) => {
  status.textContent = "Could not load the setting: " + error.message;
});
