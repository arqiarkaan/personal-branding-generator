import { useState, useCallback, useRef, useEffect } from "react";
import type { UserProfile, AvatarStatus } from "@/types/brand";

interface UseAvatarGenerationOptions {
  pollInterval?: number;
  maxAttempts?: number;
  onComplete?: (imageUrl: string) => void;
  onError?: (error: Error) => void;
}

export function useAvatarGeneration(options?: UseAvatarGenerationOptions) {
  const pollInterval = options?.pollInterval ?? 3000;
  const maxAttempts = options?.maxAttempts ?? 60; // 3 minutes max

  const [status, setStatus] = useState<AvatarStatus>({ status: "idle" });
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const pollCountRef = useRef(0);
  const pollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearPolling = useCallback(() => {
    if (pollTimeoutRef.current) {
      clearTimeout(pollTimeoutRef.current);
      pollTimeoutRef.current = null;
    }
    pollCountRef.current = 0;
  }, []);

  const pollStatus = useCallback(
    async (taskId: string) => {
      try {
        const response = await fetch(`/api/generate-avatar?taskId=${taskId}`);

        if (!response.ok) {
          throw new Error("Failed to check avatar status");
        }

        const data = await response.json();

        if (data.status === "completed" && data.imageUrl) {
          setImageUrl(data.imageUrl);
          setStatus({ status: "completed", taskId });
          clearPolling();
          options?.onComplete?.(data.imageUrl);
          return;
        }

        if (data.status === "failed") {
          setStatus({ status: "error", taskId });
          clearPolling();
          options?.onError?.(new Error(data.error || "Avatar generation failed"));
          return;
        }

        // Still pending - continue polling
        pollCountRef.current += 1;

        if (pollCountRef.current >= maxAttempts) {
          setStatus({ status: "error", taskId });
          clearPolling();
          options?.onError?.(new Error("Avatar generation timed out"));
          return;
        }

        // Schedule next poll
        pollTimeoutRef.current = setTimeout(() => pollStatus(taskId), pollInterval);
      } catch (error) {
        setStatus({ status: "error", taskId });
        clearPolling();
        options?.onError?.(error instanceof Error ? error : new Error(String(error)));
      }
    },
    [pollInterval, maxAttempts, clearPolling, options]
  );

  const generateAvatar = useCallback(
    async (userData: UserProfile, brandContent: {
      tagline: string;
      valueProposition: string;
      strengths: string;
    }) => {
      clearPolling();
      setStatus({ status: "pending" });
      setImageUrl(null);

      try {
        const response = await fetch("/api/generate-avatar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userData, brandContent }),
        });

        if (!response.ok) {
          throw new Error("Failed to initiate avatar generation");
        }

        const data = await response.json();

        if (data.taskId) {
          setStatus({ status: "pending", taskId: data.taskId });
          // Start polling
          pollTimeoutRef.current = setTimeout(() => pollStatus(data.taskId), pollInterval);
        }
      } catch (error) {
        setStatus({ status: "error" });
        options?.onError?.(error instanceof Error ? error : new Error(String(error)));
      }
    },
    [pollInterval, pollStatus, clearPolling, options]
  );

  const setWaiting = useCallback(() => {
    setStatus({ status: "waiting" });
  }, []);

  const reset = useCallback(() => {
    clearPolling();
    setStatus({ status: "idle" });
    setImageUrl(null);
  }, [clearPolling]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearPolling();
  }, [clearPolling]);

  return {
    status,
    imageUrl,
    generateAvatar,
    setWaiting,
    reset,
    isWaiting: status.status === "waiting",
    isPending: status.status === "pending",
    isCompleted: status.status === "completed",
    isError: status.status === "error",
  };
}
