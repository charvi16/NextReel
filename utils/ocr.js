// utils/ocr.js
// This wraps Tesseract.js. You must add Tesseract to your build.
// e.g., import Tesseract from "tesseract.js";
import Tesseract from 'tesseract.js';
setupTesseract(Tesseract);

let TesseractInstance = null;

export function setupTesseract(instance) {
  TesseractInstance = instance;
}

export async function runOcrOnImageElement(imgEl) {
  if (!TesseractInstance || !imgEl) return "";

  const src = imgEl.src;
  if (!src) return "";

  const result = await TesseractInstance.recognize(src, "eng");
  return result.data.text || "";
}
