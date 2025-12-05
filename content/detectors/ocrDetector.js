// content/detectors/ocrDetector.js
import { runOcrOnImageElement } from "../../utils/ocr.js";

export async function detectTextFromThumbnail(thumbnailElement) {
  try {
    const text = await runOcrOnImageElement(thumbnailElement);
    return text;
  } catch (err) {
    console.error("[ReelTrail] OCR failed:", err);
    return "";
  }
}
