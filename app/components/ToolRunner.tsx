"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// Each tool is its own chunk, so a page only loads the tool it shows.
const runners: Record<string, ComponentType> = {
  "image-compressor": dynamic(() => import("@/components/tools/ImageCompressor")),
  "image-converter": dynamic(() => import("@/components/tools/ImageConverter")),
  "image-resizer": dynamic(() => import("@/components/tools/ImageResizer")),
  "image-enhancer": dynamic(() => import("@/components/tools/ImageEnhancer")),
  "merge-pdf": dynamic(() => import("@/components/tools/MergePdf")),
  "split-pdf": dynamic(() => import("@/components/tools/SplitPdf")),
  "jpg-to-pdf": dynamic(() => import("@/components/tools/JpgToPdf")),
  "pdf-to-jpg": dynamic(() => import("@/components/tools/PdfToJpg")),
  "rotate-pdf": dynamic(() => import("@/components/tools/RotatePdf")),
  "qr-code-generator": dynamic(() => import("@/components/tools/QrCodeGenerator")),
  "password-generator": dynamic(() => import("@/components/tools/PasswordGenerator")),
  "emi-calculator": dynamic(() => import("@/components/tools/EmiCalculator")),
  "gst-calculator": dynamic(() => import("@/components/tools/GstCalculator")),
  "sip-calculator": dynamic(() => import("@/components/tools/SipCalculator")),
  "age-calculator": dynamic(() => import("@/components/tools/AgeCalculator")),
  "percentage-calculator": dynamic(() => import("@/components/tools/PercentageCalculator")),
  "bmi-calculator": dynamic(() => import("@/components/tools/BmiCalculator")),
  "date-difference-calculator": dynamic(() => import("@/components/tools/DateDifferenceCalculator")),
  "word-counter": dynamic(() => import("@/components/tools/WordCounter")),
  "case-converter": dynamic(() => import("@/components/tools/CaseConverter")),
  "json-formatter": dynamic(() => import("@/components/tools/JsonFormatter")),
  "base64-encoder-decoder": dynamic(() => import("@/components/tools/Base64EncoderDecoder")),
};

export default function ToolRunner({ slug }: { slug: string }) {
  const Runner = runners[slug];
  return Runner ? <Runner /> : null;
}
