import { handle, type ExportRequest, type PreviewRequest } from "./enhance-core";

self.onmessage = async ({ data }: MessageEvent<PreviewRequest | ExportRequest>) => {
  try {
    const result = await handle(data);
    const transfer = "before" in result ? [result.before, result.after] : [];
    self.postMessage({ result }, { transfer });
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : "Something went wrong with this photo." });
  }
};
