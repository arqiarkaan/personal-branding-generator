import type { UserProfile } from "@/types/brand";

export function generateAvatarPrompt(userData: UserProfile): string {
  const { major, technicalSkills, softSkills, targetIndustry, values } = userData;

  // Determine professional style based on industry and major
  const isTechField =
    major.toLowerCase().includes("informatika") ||
    major.toLowerCase().includes("komputer") ||
    major.toLowerCase().includes("data") ||
    targetIndustry.toLowerCase().includes("teknologi") ||
    targetIndustry.toLowerCase().includes("it");

  const isCreativeField =
    major.toLowerCase().includes("desain") ||
    major.toLowerCase().includes("seni") ||
    major.toLowerCase().includes("komunikasi") ||
    targetIndustry.toLowerCase().includes("kreatif") ||
    targetIndustry.toLowerCase().includes("media");

  const isBusinessField =
    major.toLowerCase().includes("manajemen") ||
    major.toLowerCase().includes("bisnis") ||
    major.toLowerCase().includes("akuntansi") ||
    targetIndustry.toLowerCase().includes("bisnis") ||
    targetIndustry.toLowerCase().includes("finance");

  // Build professional context
  const professionalContext = isTechField
    ? "tech-savvy professional, modern and innovative"
    : isCreativeField
      ? "creative professional, artistic and expressive"
      : isBusinessField
        ? "business professional, confident and approachable"
        : "young professional, confident and approachable";

  const attireStyle = isTechField
    ? "smart casual, modern minimalist style"
    : isCreativeField
      ? "stylish business casual with creative touches"
      : "professional business attire, well-groomed";

  // Create avatar prompt in English (better results with image models)
  return `Professional headshot portrait of a young Indonesian ${professionalContext}, ${attireStyle}, friendly and confident expression, soft natural lighting, clean neutral background, high quality professional photography, LinkedIn profile picture style, well-lit face, engaging eyes, slight smile, professional and approachable appearance, photorealistic, sharp focus, studio lighting setup, suitable for corporate and professional use.

Style notes: Clean, modern, professional appearance. The person should look like a fresh graduate or young professional ready for the Indonesian job market. Neutral solid background (light gray or soft white). Professional grooming. The image should convey competence, warmth, and professionalism.

Negative prompt: cartoon, anime, illustration, heavy makeup, flashy jewelry, casual clothes, messy hair, harsh lighting, busy background, text, watermark, low quality, distorted features, unnatural pose.`;
}

// Simplified prompt for faster generation
export function generateSimpleAvatarPrompt(userData: UserProfile): string {
  return `Professional LinkedIn headshot of a young Indonesian professional, business casual attire, friendly confident expression, soft natural lighting, clean neutral background, high quality portrait photography, sharp focus, professional appearance.

Negative: cartoon, illustration, casual, harsh lighting, busy background, text, watermark.`;
}
