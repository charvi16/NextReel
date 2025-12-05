// content/detectors/similarityDetector.js
import { detectPartInfo } from "./regexDetector.js";
import { loadEmbeddingModel, cosineSimilarity } from "../../utils/embeddings.js";

let embeddingModelPromise = null;
async function getEmbeddingModel() {
  if (!embeddingModelPromise) {
    embeddingModelPromise = loadEmbeddingModel();
  }
  return embeddingModelPromise;
}

export async function detectSeriesFromReels(currentReel, reels) {
  const model = await getEmbeddingModel();

  const currentEmbedding = await model.embed(currentReel.caption || "");
  const enriched = await Promise.all(
    reels.map(async (reel) => {
      const emb = await model.embed(reel.caption || "");
      const sim = cosineSimilarity(currentEmbedding, emb);
      const partInfo = detectPartInfo(reel.caption || "");
      return { ...reel, similarity: sim, partInfo };
    })
  );

  const threshold = 0.4; // adjustable
  const related = enriched.filter((r) => r.similarity >= threshold);

  // Sort by part number if available, else by similarity
  related.sort((a, b) => {
    const pa = a.partInfo?.part ?? 999;
    const pb = b.partInfo?.part ?? 999;
    if (pa !== pb) return pa - pb;
    return b.similarity - a.similarity;
  });

  return related;
}
