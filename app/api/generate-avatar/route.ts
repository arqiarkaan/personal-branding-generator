import type { NextRequest } from "next/server";
import type { UserProfile } from "@/types/brand";

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY;
const DASHSCOPE_BASE_URL = "https://dashscope-intl.aliyuncs.com";

// Generate a creative avatar prompt with background and objects
function generateCreativeAvatarPrompt(
  userData: UserProfile,
  brandContent: {
    tagline: string;
    valueProposition: string;
    strengths: string;
  }
): string {
  const industry = userData.targetIndustry?.toLowerCase() || "technology";
  const skills = [...userData.technicalSkills, ...userData.softSkills].slice(0, 3);
  
  // Determine visual elements based on industry
  let backgroundElements = "";
  let objects = "";
  let colorScheme = "";
  
  if (industry.includes("tech") || industry.includes("it") || industry.includes("software")) {
    backgroundElements = "modern tech workspace, floating code snippets, circuit patterns, holographic displays";
    objects = "laptop, gadgets, futuristic devices, data visualization";
    colorScheme = "blue and purple gradients, neon accents";
  } else if (industry.includes("business") || industry.includes("finance") || industry.includes("marketing")) {
    backgroundElements = "elegant office interior, city skyline, abstract geometric shapes";
    objects = "briefcase, charts, digital screens, modern furniture";
    colorScheme = "navy blue, gold accents, professional grey tones";
  } else if (industry.includes("design") || industry.includes("creative") || industry.includes("art")) {
    backgroundElements = "colorful creative studio, art supplies, abstract patterns, vibrant splashes";
    objects = "design tools, creative materials, digital tablet, color palette";
    colorScheme = "vibrant multi-color, creative gradients";
  } else if (industry.includes("health") || industry.includes("medical")) {
    backgroundElements = "modern medical facility, clean clinical environment, scientific elements";
    objects = "medical instruments, health symbols, research equipment";
    colorScheme = "clean white, teal accents, professional blue";
  } else {
    backgroundElements = "professional modern environment, abstract shapes, dynamic elements";
    objects = "professional tools, modern gadgets, success symbols";
    colorScheme = "sophisticated neutral tones with accent colors";
  }

  const skillElements = skills.length > 0 ? `representing expertise in ${skills.join(", ")}` : "";
  
  return `Create a stunning, creative professional avatar/portrait illustration.

Subject: A confident, professional young Indonesian ${userData.major || "professional"} student.
Setting: ${backgroundElements}
Objects around: ${objects}
Color scheme: ${colorScheme}

Key details:
- Person should have a friendly, approachable expression
- Wearing smart professional attire suitable for ${industry}
- ${skillElements}
- Dynamic composition with depth and visual interest
- High-quality digital art style
- Professional yet creative and modern aesthetic
- Include elements from their field: ${userData.major || "professional work"}
- Brand essence: "${brandContent.tagline || "Professional excellence"}"

Style: Modern digital illustration, professional creative portrait, vibrant but sophisticated, suitable for LinkedIn and professional profiles. High resolution, polished finish, artistic yet professional.`;
}

// POST: Initiate avatar generation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userData, brandContent } = body as {
      userData: UserProfile;
      brandContent: {
        tagline: string;
        valueProposition: string;
        strengths: string;
      };
    };

    if (!userData) {
      return new Response(JSON.stringify({ error: "Missing userData" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!DASHSCOPE_API_KEY) {
      return new Response(JSON.stringify({ error: "API key not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Generate creative avatar prompt
    const avatarPrompt = generateCreativeAvatarPrompt(userData, brandContent);

    // Initiate async image generation using qwen-image-plus
    const response = await fetch(`${DASHSCOPE_BASE_URL}/api/v1/services/aigc/text2image/image-synthesis`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DASHSCOPE_API_KEY}`,
        "X-DashScope-Async": "enable",
      },
      body: JSON.stringify({
        model: "qwen-image-plus",
        input: {
          prompt: avatarPrompt,
        },
        parameters: {
          style: "<auto>",
          size: "1024*1024",
          n: 1,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("DashScope API error:", errorText);
      return new Response(
        JSON.stringify({
          error: "Gagal membuat avatar. Silakan coba lagi.",
          details: errorText,
        }),
        {
          status: response.status,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const result = await response.json();

    if (result.output?.task_id) {
      return new Response(
        JSON.stringify({
          taskId: result.output.task_id,
          status: "pending",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: "Failed to initiate avatar generation" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in generate-avatar POST:", error);
    return new Response(
      JSON.stringify({
        error: "Terjadi kesalahan. Silakan coba lagi.",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// GET: Poll avatar generation status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get("taskId");

    if (!taskId) {
      return new Response(JSON.stringify({ error: "Missing taskId" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!DASHSCOPE_API_KEY) {
      return new Response(JSON.stringify({ error: "API key not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Query task status
    const response = await fetch(
      `${DASHSCOPE_BASE_URL}/api/v1/tasks/${taskId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${DASHSCOPE_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("DashScope task query error:", errorText);
      return new Response(
        JSON.stringify({
          error: "Gagal mengecek status avatar.",
          details: errorText,
        }),
        {
          status: response.status,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const result = await response.json();
    const taskStatus = result.output?.task_status;

    if (taskStatus === "SUCCEEDED") {
      const imageUrl = result.output?.results?.[0]?.url;
      return new Response(
        JSON.stringify({
          status: "completed",
          imageUrl,
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (taskStatus === "FAILED") {
      return new Response(
        JSON.stringify({
          status: "failed",
          error: result.output?.message || "Avatar generation failed",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Still pending or running
    return new Response(
      JSON.stringify({
        status: "pending",
        taskId,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in generate-avatar GET:", error);
    return new Response(
      JSON.stringify({
        error: "Terjadi kesalahan. Silakan coba lagi.",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
