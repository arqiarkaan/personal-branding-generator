import { createQwen } from "qwen-ai-provider-v5";

// Create Qwen provider instance for Alibaba DashScope API
// Using international endpoint for non-China regions (Singapore, Indonesia, etc.)
export const qwen = createQwen({
  baseURL: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
  apiKey: process.env.DASHSCOPE_API_KEY,
});

// Model options for text generation (Qwen3.5/Qwen3 series)
export const QWEN_MODELS = {
  // Fast and cost-effective
  flash: "qwen3.5-flash",
  // Balanced performance and quality (recommended)
  plus: "qwen3.5-plus",
  // Best quality for complex tasks
  max: "qwen-max",
  // Legacy aliases (Qwen3 versions)
  turbo: "qwen-turbo",
  legacyPlus: "qwen-plus",
} as const;

// Default model for brand generation
export const DEFAULT_MODEL = QWEN_MODELS.plus;

// Image generation models (Qwen-Image series)
export const IMAGE_MODELS = {
  // Fast generation
  plus: "qwen-image-plus",
  // Best quality
  max: "qwen-image-max",
  // Recommended pro version
  pro: "qwen-image-2.0-pro",
} as const;

// Default image model
export const DEFAULT_IMAGE_MODEL = IMAGE_MODELS.plus;
