"use client";

import * as React from "react";
import { Separator } from "@/components/ui/separator";
import type { GeneratedBrand, UserProfile } from "@/types/brand";

interface BrandCardPreviewProps {
  profile: UserProfile;
  brand: GeneratedBrand;
}

export function BrandCardPreview({ profile, brand }: BrandCardPreviewProps) {
  return (
    <div className="w-full max-w-2xl mx-auto bg-card border rounded-xl overflow-hidden">
      {/* Header with Avatar and Tagline */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6">
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {brand.avatarUrl ? (
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20 shadow-md">
                <img
                  src={brand.avatarUrl}
                  alt="Professional Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/20">
                <span className="text-2xl font-bold text-primary">
                  {profile.major?.charAt(0) || profile.university?.charAt(0) || "?"}
                </span>
              </div>
            )}
          </div>

          {/* Name and Tagline */}
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold truncate">
              {profile.major || "Professional"}
            </h2>
            <p className="text-sm text-muted-foreground truncate">
              {profile.university} {profile.degreeLevel && `• ${profile.degreeLevel}`}
            </p>
            {brand.brandTagline && (
              <p className="mt-2 text-lg font-semibold text-primary italic">
                &ldquo;{brand.brandTagline}&rdquo;
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      {brand.valueProposition && (
        <div className="p-6 bg-primary/5">
          <h3 className="text-sm font-semibold text-muted-foreground mb-2">
            Value Proposition
          </h3>
          <p className="text-sm leading-relaxed">{brand.valueProposition}</p>
        </div>
      )}

      <Separator />

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* LinkedIn Bio */}
        {brand.linkedinBio && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              LinkedIn Bio
            </h3>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {brand.linkedinBio}
            </p>
          </div>
        )}

        {/* Elevator Pitch */}
        {brand.elevatorPitch && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Elevator Pitch
            </h3>
            <p className="text-sm leading-relaxed italic">
              &ldquo;{brand.elevatorPitch}&rdquo;
            </p>
          </div>
        )}

        {/* Core Strengths */}
        {brand.strengthsNarrative && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Core Strengths
            </h3>
            <div className="text-sm leading-relaxed whitespace-pre-wrap">
              {brand.strengthsNarrative}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <Separator />
      <div className="p-4 bg-muted/30 text-center">
        <p className="text-xs text-muted-foreground">
          Personal Brand Architect | Generated with AI
        </p>
      </div>
    </div>
  );
}
