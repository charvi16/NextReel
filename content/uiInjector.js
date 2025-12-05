// content/uiInjector.js

let buttonElement = null;

export function injectFloatingButton(onClick) {
  if (buttonElement) return;

  buttonElement = document.createElement("button");
  buttonElement.innerText = "Find Next Reel";
  buttonElement.id = "reeltrail-floating-btn";

  Object.assign(buttonElement.style, {
    position: "fixed",
    right: "20px",
    bottom: "80px",
    zIndex: 999999,
    padding: "10px 16px",
    borderRadius: "999px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
  });

  buttonElement.addEventListener("click", () => {
    injectSidebar();
    onClick();
  });

  document.body.appendChild(buttonElement);
}

function injectSidebar() {
  if (document.getElementById("reeltrail-sidebar-container")) return;

  const container = document.createElement("div");
  container.id = "reeltrail-sidebar-container";

  Object.assign(container.style, {
    position: "fixed",
    top: 0,
    right: 0,
    width: "320px",
    height: "100vh",
    background: "#0f172a",
    color: "#e5e7eb",
    zIndex: 999998,
    boxShadow: "0 0 20px rgba(0,0,0,0.5)",
    transform: "translateX(100%)",
    transition: "transform 0.25s ease-in-out"
  });

  const iframe = document.createElement("iframe");
  iframe.src = chrome.runtime.getURL("sidebar/sidebar.html");
  iframe.style.border = "none";
  iframe.style.width = "100%";
  iframe.style.height = "100%";

  container.appendChild(iframe);
  document.body.appendChild(container);

  requestAnimationFrame(() => {
    container.style.transform = "translateX(0%)";
  });
}
