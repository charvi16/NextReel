// utils/embeddings.js
// Placeholder for TensorFlow.js embedding logic.
import * as use from '@tensorflow-models/universal-sentence-encoder';

export async function loadEmbeddingModel() {
  // TODO: load TF.js model, e.g.,
  // const model = await use.load();
  // return model;
  return {
    async embed(text) {
      // extremely dumb fake embedding:
      const vec = new Array(16).fill(0).map((_, i) => (text.length + i) % 7);
      return vec;
    }
  };
}

export function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
  if (!magA || !magB) return 0;
  return dot / (magA * magB);
}
