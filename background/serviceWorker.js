// background/serviceWorker.js

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete" || !tab.url) return;

  const isInstagramReel = /^https:\/\/www\.instagram\.com\/reel\//.test(tab.url);
  if (isInstagramReel) {
    chrome.tabs.sendMessage(tabId, { type: "REEL_PAGE_DETECTED" });
  }
});

// Optional: message relay, caching helpers, etc.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "LOG") {
    console.log("[ReelTrail LOG]", message.payload);
  }

  if (message.type === "CACHE_SERIES") {
    chrome.storage.local.set(
      { [`series_${message.key}`]: message.data },
      () => sendResponse({ success: true })
    );
    return true; // async
  }

  if (message.type === "GET_CACHED_SERIES") {
    chrome.storage.local.get([`series_${message.key}`], (res) => {
      sendResponse({ data: res[`series_${message.key}`] || null });
    });
    return true; // async
  }
});
