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

export function BrandCardExport({ profile, brand }: BrandCardExportProps) {
  const [isExporting, setIsExporting] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!cardRef.current) return;

    setIsExporting(true);

    try {
      const timestamp = new Date().toISOString().split("T")[0];
      const filename = `personal-brand-card-${timestamp}.png`;

      const dataUrl = await toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 2,
        cacheBust: true,
        skipFonts: true,
      });

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Export failed:", error);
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
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <ExportableCard profile={profile} brand={brand} />
      </div>

      <Button onClick={handleExport} disabled={isExporting} size="lg">
        {isExporting ? (
          <>
            <LoaderIcon className="size-4 animate-spin" />
            Mengunduh...
          </>
        ) : (
          <>
            <DownloadIcon className="size-4" />
            Download Brand Card
          </>
        )}
      </Button>
    </>
  );
}

// Separate component for the exportable card with inline styles
function ExportableCard({ profile, brand }: BrandCardExportProps) {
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
          background: "linear-gradient(to bottom right, rgba(23, 23, 23, 0.05), rgba(23, 23, 23, 0.02))",
          padding: "32px",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "24px" }}>
          {/* Avatar */}
          <div style={{ flexShrink: 0 }}>
            {brand.avatarUrl ? (
              <img
                src={brand.avatarUrl}
                alt="Avatar"
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid rgba(23, 23, 23, 0.1)",
                }}
              />
            ) : (
              <div
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: "50%",
                  backgroundColor: "#f5f5f5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(23, 23, 23, 0.1)",
                }}
              >
                <span style={{ fontSize: "32px", fontWeight: "bold", color: "#737373" }}>
                  {profile.university?.charAt(0) || "?"}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: "24px", fontWeight: "bold", margin: 0 }}>
              {profile.major || "Professional"}
            </h2>
            <p style={{ fontSize: "14px", color: "#737373", margin: "4px 0 0 0" }}>
              {profile.university}
            </p>
            {brand.brandTagline && (
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#171717",
                  marginTop: "12px",
                  fontStyle: "italic",
                }}
              >
                "{brand.brandTagline}"
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      {brand.valueProposition && (
        <div style={{ padding: "24px 32px", backgroundColor: "rgba(23, 23, 23, 0.02)" }}>
          <h3 style={{ fontSize: "12px", fontWeight: 600, color: "#737373", marginBottom: "8px", textTransform: "uppercase" }}>
            Value Proposition
          </h3>
          <p style={{ fontSize: "14px", lineHeight: 1.6, margin: 0 }}>{brand.valueProposition}</p>
        </div>
      )}

      {/* Divider */}
      <div style={{ height: "1px", backgroundColor: "#e5e5e5" }} />

      {/* Main Content */}
      <div style={{ padding: "32px" }}>
        {/* LinkedIn Bio */}
        {brand.linkedinBio && (
          <div style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "12px", fontWeight: 600, color: "#737373", marginBottom: "8px", textTransform: "uppercase" }}>
              LinkedIn Bio
            </h3>
            <p style={{ fontSize: "14px", lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>
              {brand.linkedinBio}
            </p>
          </div>
        )}

        {/* Elevator Pitch */}
        {brand.elevatorPitch && (
          <div style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "12px", fontWeight: 600, color: "#737373", marginBottom: "8px", textTransform: "uppercase" }}>
              Elevator Pitch
            </h3>
            <p style={{ fontSize: "14px", lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
              "{brand.elevatorPitch}"
            </p>
          </div>
        )}

        {/* Core Strengths */}
        {brand.strengthsNarrative && (
          <div>
            <h3 style={{ fontSize: "12px", fontWeight: 600, color: "#737373", marginBottom: "8px", textTransform: "uppercase" }}>
              Core Strengths
            </h3>
            <p style={{ fontSize: "14px", lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>
              {brand.strengthsNarrative}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ height: "1px", backgroundColor: "#e5e5e5" }} />
      <div style={{ padding: "16px 32px", backgroundColor: "rgba(23, 23, 23, 0.02)", textAlign: "center" }}>
        <p style={{ fontSize: "12px", color: "#737373", margin: 0 }}>
          Personal Brand Architect | Generated with AI
        </p>
      </div>
    </div>
  );
}
