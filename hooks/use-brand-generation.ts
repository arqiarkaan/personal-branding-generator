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

        // Handle streaming response
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            // Parse the data stream format
            const lines = chunk.split("\n");
            for (const line of lines) {
              if (line.startsWith("0:")) {
                const text = line.slice(2).replace(/^"(.*)"$/, "$1");
                fullContent += text;
                setGeneratedContent((prev) => ({
                  ...prev,
                  [outputType]: fullContent,
                }));
              }
            }
          }
        }

        setGenerationStatus((prev) => ({ ...prev, [outputType]: "completed" }));
        options?.onComplete?.();
      } catch (error) {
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
