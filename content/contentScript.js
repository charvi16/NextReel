// content/contentScript.js
import { injectFloatingButton } from "./uiInjector.js";
import { detectAndBuildSeries } from "./scraper.js";

let buttonInjected = false;

function onReelPageDetected() {
  if (!buttonInjected) {
    injectFloatingButton(onFindNextReelClick);
    buttonInjected = true;
  }
}

async function onFindNextReelClick() {
  try {
    // 1. Extract current reel context (caption, creator, etc.)
    const reelContext = getCurrentReelContext();

    if (!reelContext) {
      console.warn("[ReelTrail] Could not detect reel context.");
      return;
    }

    // 2. Scrape creator's other reels & detect series
    const series = await detectAndBuildSeries(reelContext);

    // 3. Inject sidebar UI with results
    window.postMessage(
      { type: "REELTRAIL_SERIES_RESULT", payload: { series, currentReelId: reelContext.reelId } },
      "*"
    );
  } catch (err) {
    console.error("[ReelTrail] Error finding next reel:", err);
  }
}

function getCurrentReelContext() {
  try {
    const url = window.location.href;
    const regex = /instagram\.com\/reel\/([^/]+)/;
    const match = url.match(regex);
    const reelId = match ? match[1] : null;

    const captionElement = document.querySelector("div[role='button'] span, h1"); // very rough fallback
    const caption = captionElement ? captionElement.innerText : "";

    const creatorElement = document.querySelector("header a[href*='/'] span");
    const creatorName = creatorElement ? creatorElement.innerText : "";

    return {
      reelId,
      url,
      caption,
      creatorName
    };
  } catch (e) {
    console.error("[ReelTrail] Failed to get reel context", e);
    return null;
  }
}

// Listen to background
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "REEL_PAGE_DETECTED") {
    onReelPageDetected();
  }
});

// Listen to our own injected sidebar window messages if needed
window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  if (event.data?.type === "REELTRAIL_DEBUG") {
    console.log("[ReelTrail DEBUG]", event.data.payload);
  }
});
