import { useState, useCallback } from "react";
import type { UserProfile, GenerationStatus } from "@/types/brand";

interface UseBrandGenerationOptions {
  onComplete?: () => void;
  onError?: (error: Error) => void;
}

export function useBrandGeneration(options?: UseBrandGenerationOptions) {
  const [generationStatus, setGenerationStatus] = useState<Record<string, GenerationStatus>>({
    linkedinBio: "idle",
    elevatorPitch: "idle",
    valueProposition: "idle",
    strengthsNarrative: "idle",
    brandTagline: "idle",
  });

  const [generatedContent, setGeneratedContent] = useState<Record<string, string>>({
    linkedinBio: "",
    elevatorPitch: "",
    valueProposition: "",
    strengthsNarrative: "",
    brandTagline: "",
  });

  const generateContent = useCallback(
    async (userData: UserProfile, outputType: keyof typeof generatedContent) => {
      setGenerationStatus((prev) => ({ ...prev, [outputType]: "loading" }));

      try {
        const response = await fetch("/api/generate-brand", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userData, outputType }),
        });

        if (!response.ok) {
          throw new Error(`Failed to generate ${outputType}`);
        }

        setGenerationStatus((prev) => ({ ...prev, [outputType]: "streaming" }));

        // Handle streaming response - toTextStreamResponse() returns plain text chunks
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            // Decode the chunk and append directly (plain text format)
            const chunk = decoder.decode(value, { stream: true });
            fullContent += chunk;
            setGeneratedContent((prev) => ({
              ...prev,
              [outputType]: fullContent,
            }));
          }
        }

        setGenerationStatus((prev) => ({ ...prev, [outputType]: "completed" }));
        options?.onComplete?.();
      } catch (error) {
        console.error(`Error generating ${outputType}:`, error);
        setGenerationStatus((prev) => ({ ...prev, [outputType]: "error" }));
        options?.onError?.(error instanceof Error ? error : new Error(String(error)));
      }
    },
    [options]
  );

  const generateAllContent = useCallback(
    async (userData: UserProfile) => {
      const outputTypes = [
        "linkedinBio",
        "elevatorPitch",
        "valueProposition",
        "strengthsNarrative",
        "brandTagline",
      ] as const;

      // Generate all content in parallel
      await Promise.all(outputTypes.map((type) => generateContent(userData, type)));
    },
    [generateContent]
  );

  const reset = useCallback(() => {
    setGenerationStatus({
      linkedinBio: "idle",
      elevatorPitch: "idle",
      valueProposition: "idle",
      strengthsNarrative: "idle",
      brandTagline: "idle",
    });
    setGeneratedContent({
      linkedinBio: "",
      elevatorPitch: "",
      valueProposition: "",
      strengthsNarrative: "",
      brandTagline: "",
    });
  }, []);

  return {
    generationStatus,
    generatedContent,
    generateContent,
    generateAllContent,
    reset,
  };
}
