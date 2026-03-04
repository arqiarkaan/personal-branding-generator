import { createQwen } from "qwen-ai-provider-v5";

// Create Qwen provider instance for Alibaba DashScope API
export const qwen = createQwen({
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
  apiKey: process.env.DASHSCOPE_API_KEY,
});

// Model options for text generation
export const QWEN_MODELS = {
  // Fast and cost-effective for simple tasks
  turbo: "qwen-turbo",
  // Balanced performance and quality
  plus: "qwen-plus",
  // Best quality for complex tasks
  max: "qwen-max",
} as const;

// Default model for brand generation
export const DEFAULT_MODEL = QWEN_MODELS.plus;

// Image generation models
export const IMAGE_MODELS = {
  // Fast generation
  flash: "wan2.2-t2i-flash",
  // Standard quality
  standard: "wanx-v1",
} as const;

// Default image model
export const DEFAULT_IMAGE_MODEL = IMAGE_MODELS.flash;
