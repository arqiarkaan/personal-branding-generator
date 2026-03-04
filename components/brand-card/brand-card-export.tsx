"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { DownloadIcon, LoaderIcon, ImageOffIcon } from "lucide-react";
import { toPng } from "html-to-image";
import type { GeneratedBrand, UserProfile } from "@/types/brand";

interface BrandCardExportProps {
  profile: UserProfile;
  brand: GeneratedBrand;
}

// Convert image URL to base64 using server proxy to avoid CORS issues
async function imageToBase64(externalUrl: string): Promise<string | null> {
  try {
    // Use our server-side proxy to fetch the image
    const proxyUrl = `/api/image-proxy?url=${encodeURIComponent(externalUrl)}`;
    const response = await fetch(proxyUrl);
    
    if (!response.ok) return null;
    
    const blob = await response.blob();
    
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Failed to convert image to base64:", error);
    return null;
  }
}

export function BrandCardExport({ profile, brand }: BrandCardExportProps) {
  const [isExporting, setIsExporting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [base64Avatar, setBase64Avatar] = React.useState<string | null>(null);
  const [isConvertingAvatar, setIsConvertingAvatar] = React.useState(false);
  const [showExportCard, setShowExportCard] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  // Pre-convert avatar to base64 when brand changes
  React.useEffect(() => {
    if (brand.avatarUrl) {
      setIsConvertingAvatar(true);
      imageToBase64(brand.avatarUrl)
        .then((result) => {
          setBase64Avatar(result);
          setIsConvertingAvatar(false);
        })
        .catch(() => {
          setBase64Avatar(null);
          setIsConvertingAvatar(false);
        });
    } else {
      setBase64Avatar(null);
      setIsConvertingAvatar(false);
    }
  }, [brand.avatarUrl]);

  const handleExport = async () => {
    setError(null);
    
    // If avatar exists but hasn't been converted, try again
    if (brand.avatarUrl && !base64Avatar && !isConvertingAvatar) {
      setIsConvertingAvatar(true);
      const result = await imageToBase64(brand.avatarUrl);
      setBase64Avatar(result);
      setIsConvertingAvatar(false);
      
      if (!result) {
        // Continue without avatar instead of blocking
        console.warn("Avatar failed to load, exporting without avatar");
      }
    }
    
    // Show the card for rendering
    setShowExportCard(true);
    
    // Wait for card to be rendered
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    if (!cardRef.current) {
      setError("Card element not found");
      setShowExportCard(false);
      return;
    }

    setIsExporting(true);

    try {
      const timestamp = new Date().toISOString().split("T")[0];
      const filename = `personal-brand-card-${timestamp}.png`;

      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true,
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
      setShowExportCard(false);
    }
  };

  // Determine button state
  const hasAvatar = !!brand.avatarUrl;
  const isLoading = isConvertingAvatar || isExporting;

  return (
    <>
      {/* Card for export - rendered on screen during export */}
      {showExportCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isExporting) {
              setShowExportCard(false);
            }
          }}
        >
          <div className="relative">
            {isExporting && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-xl z-10">
                <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-lg shadow-lg">
                  <LoaderIcon className="size-5 animate-spin" />
                  <span>Mengunduh...</span>
                </div>
              </div>
            )}
            <div
              ref={cardRef}
              style={{
                width: "800px",
                backgroundColor: "#ffffff",
                fontFamily: "system-ui, -apple-system, sans-serif",
                overflow: "hidden",
                borderRadius: "12px",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              }}
            >
              <ExportableCard profile={profile} brand={brand} avatarBase64={base64Avatar} />
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center gap-2">
        <Button 
          onClick={handleExport} 
          disabled={isLoading} 
          size="lg" 
          className="gap-2 h-14 px-8 text-base font-medium"
        >
          {isLoading ? (
            <>
              <LoaderIcon className="size-5 animate-spin" />
              {isConvertingAvatar ? "Memuat avatar..." : "Mengunduh..."}
            </>
          ) : (
            <>
              <DownloadIcon className="size-5" />
              Download Brand Card
            </>
          )}
        </Button>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {hasAvatar && !base64Avatar && !isLoading && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <ImageOffIcon className="size-3" />
            Memuat avatar...
          </p>
        )}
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
