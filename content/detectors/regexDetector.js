// content/detectors/regexDetector.js

const partRegexes = [
  /part\s*(\d+)\s*\/\s*(\d+)/i,
  /pt\.?\s*(\d+)\s*\/\s*(\d+)/i,
  /episode\s*(\d+)/i,
  /\b(\d+)\s*\/\s*(\d+)\b/
];

export function detectPartInfo(text) {
  if (!text) return null;
  for (const re of partRegexes) {
    const match = text.match(re);
    if (match) {
      if (match.length >= 3) {
        return {
          part: parseInt(match[1], 10),
          total: parseInt(match[2], 10) || null
        };
      } else if (match.length >= 2) {
        return {
          part: parseInt(match[1], 10),
          total: null
        };
      }
    }
  }
  return null;
}
