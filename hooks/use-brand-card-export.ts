import { useCallback, useRef } from "react";
import { toPng } from "html-to-image";

interface UseBrandCardExportOptions {
  filename?: string;
  pixelRatio?: number;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useBrandCardExport(options?: UseBrandCardExportOptions) {
  const cardRef = useRef<HTMLDivElement>(null);

  const exportCard = useCallback(async () => {
    if (!cardRef.current) {
      options?.onError?.(new Error("Card element not found"));
      return;
    }

    try {
      const timestamp = new Date().toISOString().split("T")[0];
      const filename = options?.filename ?? `personal-brand-card-${timestamp}.png`;

      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: options?.pixelRatio ?? 2,
        cacheBust: true,
        // Handle fonts
        fontEmbedCSS: "",
        // Skip external resources that might cause CORS issues
        skipFonts: true,
      });

      // Create download link
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      options?.onSuccess?.();
    } catch (error) {
      options?.onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  }, [options]);

  return {
    cardRef,
    exportCard,
  };
}
