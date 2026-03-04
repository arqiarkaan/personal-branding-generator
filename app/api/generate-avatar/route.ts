import type { NextRequest } from "next/server";
import type { UserProfile } from "@/types/brand";
import { generateSimpleAvatarPrompt } from "@/lib/prompts/avatar-prompt";

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY;
// Using international endpoint for non-China regions (Singapore, Indonesia, etc.)
const DASHSCOPE_BASE_URL = "https://dashscope-intl.aliyuncs.com";

// POST: Initiate avatar generation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userData } = body as { userData: UserProfile };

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

    // Generate avatar prompt from user data
    const avatarPrompt = generateSimpleAvatarPrompt(userData);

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

    // Map status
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
