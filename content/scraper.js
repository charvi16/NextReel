// content/scraper.js
import { detectSeriesFromReels } from "./detectors/similarityDetector.js";

export async function detectAndBuildSeries(currentReelContext) {
  const creatorUrl = detectCreatorProfileUrl();
  if (!creatorUrl) return [];

  const reels = await scrapeCreatorReels(creatorUrl);

  const series = detectSeriesFromReels(currentReelContext, reels);
  return series;
}

function detectCreatorProfileUrl() {
  const creatorAnchor = document.querySelector("header a[href*='/']");
  if (!creatorAnchor) return null;

  const href = creatorAnchor.href;
  const profileUrl = href.split("?")[0];
  return profileUrl;
}

async function scrapeCreatorReels(profileUrl) {
  // Simplest approach: open profile in hidden iframe and parse DOM.
  // Starter: we just approximate using current DOM & placeholder data.

  console.log("[ReelTrail] Scraping reels for", profileUrl);

  // TODO: Advanced: create hidden iframe, inject script, scroll, grab reel info.

  // Placeholder structure
  return [
    {
      reelId: "dummy1",
      url: profileUrl + "reel/dummy1/",
      caption: "Part 1/4 – how I built my SaaS",
      timestamp: Date.now() - 100000
    },
    {
      reelId: "dummy2",
      url: profileUrl + "reel/dummy2/",
      caption: "Part 2/4 – scaling to 10k MRR",
      timestamp: Date.now() - 50000
    }
  ];
}
