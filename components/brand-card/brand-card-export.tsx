"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { DownloadIcon, LoaderIcon } from "lucide-react";
import { toPng } from "html-to-image";
import type { GeneratedBrand, UserProfile } from "@/types/brand";

interface BrandCardExportProps {
  profile: UserProfile;
  brand: GeneratedBrand;
}

// Convert image URL to base64 to avoid CORS issues
async function imageToBase64(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function BrandCardExport({ profile, brand }: BrandCardExportProps) {
  const [isExporting, setIsExporting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [base64Avatar, setBase64Avatar] = React.useState<string | null>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);

  // Pre-convert avatar to base64 when brand changes
  React.useEffect(() => {
    if (brand.avatarUrl) {
      imageToBase64(brand.avatarUrl).then(setBase64Avatar);
    } else {
      setBase64Avatar(null);
    }
  }, [brand.avatarUrl]);

  const handleExport = async () => {
    if (!cardRef.current) {
      setError("Card element not found");
      return;
    }

    setIsExporting(true);
    setError(null);

    try {
      // Wait a bit for rendering to complete
      await new Promise((resolve) => setTimeout(resolve, 200));

      const timestamp = new Date().toISOString().split("T")[0];
      const filename = `personal-brand-card-${timestamp}.png`;

      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true,
        // Skip fonts to avoid loading issues
        skipFonts: true,
      });

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Export failed:", err);
      setError("Gagal mengunduh. Silakan coba lagi.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      {/* Hidden card for export with fixed dimensions */}
      <div
        ref={cardRef}
        style={{
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
          width: "800px",
          backgroundColor: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
          overflow: "hidden",
        }}
      >
        <ExportableCard profile={profile} brand={brand} avatarBase64={base64Avatar} />
      </div>

      <div className="flex flex-col items-center gap-2">
        <Button 
          onClick={handleExport} 
          disabled={isExporting} 
          size="lg" 
          className="gap-2 h-14 px-8 text-base font-medium"
        >
          {isExporting ? (
            <>
              <LoaderIcon className="size-5 animate-spin" />
              Mengunduh...
            </>
          ) : (
            <>
              <DownloadIcon className="size-5" />
              Download Brand Card
            </>
          )}
        </Button>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    </>
  );
}

// Separate component for the exportable card with inline styles
function ExportableCard({ 
  profile, 
  brand, 
  avatarBase64 
}: BrandCardExportProps & { avatarBase64: string | null }) {
  return (
    <div
      style={{
        width: "800px",
        backgroundColor: "#ffffff",
        color: "#171717",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%)",
          padding: "40px",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "24px" }}>
          {/* Avatar */}
          <div style={{ flexShrink: 0 }}>
            {avatarBase64 ? (
              <img
                src={avatarBase64}
                alt="Avatar"
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #e5e5e5",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #171717 0%, #404040 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "36px", fontWeight: "bold", color: "#ffffff" }}>
                  {profile.major?.charAt(0) || profile.university?.charAt(0) || "?"}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: "28px", fontWeight: "bold", margin: 0, color: "#171717" }}>
              {profile.major || "Professional"}
            </h2>
            <p style={{ fontSize: "16px", color: "#525252", margin: "4px 0 0 0" }}>
              {profile.university} {profile.degreeLevel && `• ${profile.degreeLevel}`}
            </p>
            {brand.brandTagline && (
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#171717",
                  marginTop: "16px",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                }}
              >
                &ldquo;{brand.brandTagline}&rdquo;
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      {brand.valueProposition && (
        <div style={{ padding: "32px 40px", backgroundColor: "#fafafa" }}>
          <h3 style={{ fontSize: "11px", fontWeight: 700, color: "#737373", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Value Proposition
          </h3>
          <p style={{ fontSize: "15px", lineHeight: 1.7, margin: 0, color: "#171717" }}>{brand.valueProposition}</p>
        </div>
      )}

      {/* Divider */}
      <div style={{ height: "1px", backgroundColor: "#e5e5e5" }} />

      {/* Main Content */}
      <div style={{ padding: "32px 40px" }}>
        {/* LinkedIn Bio */}
        {brand.linkedinBio && (
          <div style={{ marginBottom: "28px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: 700, color: "#737373", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              LinkedIn Bio
            </h3>
            <p style={{ fontSize: "15px", lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap", color: "#171717" }}>
              {brand.linkedinBio}
            </p>
          </div>
        )}

        {/* Elevator Pitch */}
        {brand.elevatorPitch && (
          <div style={{ marginBottom: "28px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: 700, color: "#737373", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Elevator Pitch
            </h3>
            <p style={{ fontSize: "15px", lineHeight: 1.7, margin: 0, fontStyle: "italic", color: "#171717" }}>
              &ldquo;{brand.elevatorPitch}&rdquo;
            </p>
          </div>
        )}

        {/* Core Strengths */}
        {brand.strengthsNarrative && (
          <div>
            <h3 style={{ fontSize: "11px", fontWeight: 700, color: "#737373", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Core Strengths
            </h3>
            <p style={{ fontSize: "15px", lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap", color: "#171717" }}>
              {brand.strengthsNarrative}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ height: "1px", backgroundColor: "#e5e5e5" }} />
      <div style={{ padding: "20px 40px", backgroundColor: "#fafafa", textAlign: "center" }}>
        <p style={{ fontSize: "12px", color: "#737373", margin: 0 }}>
          Personal Brand Architect | Generated with AI
        </p>
      </div>
    </div>
  );
}
