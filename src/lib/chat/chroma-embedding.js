export const manualEmbeddingFunction = {
  async generate() {
    throw new Error(
      'This collection expects explicit embeddings. Provide embeddings manually instead of relying on Chroma default embeddings.'
    );
  },
};
