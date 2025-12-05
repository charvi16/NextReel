// utils/storage.js

export function saveLocal(key, value) {
  chrome.storage.local.set({ [key]: value });
}

export function getLocal(key) {
  return new Promise((resolve) => {
    chrome.storage.local.get([key], (res) => {
      resolve(res[key]);
    });
  });
}
