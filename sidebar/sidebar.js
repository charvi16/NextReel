// sidebar/sidebar.js

const root = document.getElementById("sidebar-root");

let currentReelId = null;
let series = [];

function render() {
  root.innerHTML = `
    <div class="header">
      <h3>ReelTrail</h3>
      <button id="rt-close" style="
        background:none;
        border:none;
        color:#9ca3af;
        cursor:pointer;
      ">✕</button>
    </div>
    <p style="margin-top:6px;font-size:12px;color:#9ca3af;">
      Series detected: ${series.length} reels
    </p>
    <div class="series-list">
      ${
        series.length === 0
          ? `<p style="font-size:12px;color:#6b7280;">No related reels found yet.</p>`
          : series
              .map(
                (item) => `
          <div class="series-item ${
            item.reelId === currentReelId ? "current" : ""
          }" data-url="${item.url}">
            <div><strong>${item.caption || "Untitled"}</strong></div>
            <small>${item.partInfo ? `Part ${item.partInfo.part}` : "Related"}</small>
          </div>
        `
              )
              .join("")
      }
    </div>
  `;

  document.getElementById("rt-close").onclick = () => {
    // ask parent page to slide sidebar away
    window.parent.postMessage({ type: "REELTRAIL_CLOSE_SIDEBAR" }, "*");
  };

  document.querySelectorAll(".series-item").forEach((el) => {
    el.addEventListener("click", () => {
      const url = el.getAttribute("data-url");
      if (url) window.open(url, "_blank");
    });
  });
}

// Listen for messages from contentScript via parent window
window.addEventListener("message", (event) => {
  if (event.source !== window.parent) return;
  const { type, payload } = event.data || {};

  if (type === "REELTRAIL_SERIES_RESULT") {
    series = payload.series || [];
    currentReelId = payload.currentReelId || null;
    render();
  }
});

// Initial render
render();
