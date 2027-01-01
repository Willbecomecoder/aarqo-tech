import { processImage, type Job } from "./image-core";

self.onmessage = async ({ data }: MessageEvent<{ file: Blob; job: Job }>) => {
  try {
    self.postMessage({ output: await processImage(data.file, data.job) });
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : "Something went wrong with this image." });
  }
};
