import { streamText } from "ai";
import { createQwen } from "qwen-ai-provider-v5";
import type { NextRequest } from "next/server";
import type { UserProfile } from "@/types/brand";
import { generateLinkedInBioPrompt } from "@/lib/prompts/linkedin-bio";
import { generateElevatorPitchPrompt } from "@/lib/prompts/elevator-pitch";
import { generateValuePropositionPrompt } from "@/lib/prompts/value-proposition";
import { generateStrengthsNarrativePrompt } from "@/lib/prompts/strengths-narrative";
import { generateBrandTaglinePrompt } from "@/lib/prompts/brand-tagline";

// Create Qwen provider
// Using international endpoint for non-China regions (Singapore, Indonesia, etc.)
const qwen = createQwen({
  baseURL: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
  apiKey: process.env.DASHSCOPE_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userData, outputType } = body as {
      userData: UserProfile;
      outputType: "linkedinBio" | "elevatorPitch" | "valueProposition" | "strengthsNarrative" | "brandTagline";
    };

    if (!userData || !outputType) {
      return new Response(JSON.stringify({ error: "Missing userData or outputType" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get the appropriate prompt based on output type
    let prompt: string;
    switch (outputType) {
      case "linkedinBio":
        prompt = generateLinkedInBioPrompt(userData);
        break;
      case "elevatorPitch":
        prompt = generateElevatorPitchPrompt(userData);
        break;
      case "valueProposition":
        prompt = generateValuePropositionPrompt(userData);
        break;
      case "strengthsNarrative":
        prompt = generateStrengthsNarrativePrompt(userData);
        break;
      case "brandTagline":
        prompt = generateBrandTaglinePrompt(userData);
        break;
      default:
        return new Response(JSON.stringify({ error: "Invalid outputType" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
    }

    // Stream text generation using qwen3.5-flash for faster generation
    const result = streamText({
      model: qwen("qwen3.5-flash"),
      messages: [{ role: "user", content: prompt }],
    });

    // Return streaming response
    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Error in generate-brand API:", error);
    return new Response(
      JSON.stringify({
        error: "Gagal menghasilkan konten. Silakan coba lagi.",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
