"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { ProgressIndicator } from "@/components/layout/progress-indicator";
import { AcademicSection } from "@/components/forms/academic-section";
import { SkillsSection } from "@/components/forms/skills-section";
import { AchievementsSection } from "@/components/forms/achievements-section";
import { GoalsSection } from "@/components/forms/goals-section";
import { InterestsSection } from "@/components/forms/interests-section";
import { LinkedInBio } from "@/components/brand-output/linkedin-bio";
import { ElevatorPitch } from "@/components/brand-output/elevator-pitch";
import { ValueProposition } from "@/components/brand-output/value-proposition";
import { StrengthsNarrative } from "@/components/brand-output/strengths-narrative";
import { BrandTagline } from "@/components/brand-output/brand-tagline";
import { CreativeAvatar } from "@/components/brand-output/creative-avatar";
import { BrandCardPreview } from "@/components/brand-card/brand-card-preview";
import { BrandCardExport } from "@/components/brand-card/brand-card-export";
import { SparklesIcon, RefreshCwIcon, LoaderIcon } from "lucide-react";
import type { UserProfile, AppStep, DegreeLevel, GeneratedBrand } from "@/types/brand";
import { useBrandGeneration } from "@/hooks/use-brand-generation";
import { useAvatarGeneration } from "@/hooks/use-avatar-generation";

const DEFAULT_USER_PROFILE: UserProfile = {
  university: "",
  major: "",
  degreeLevel: "S1",
  technicalSkills: [],
  softSkills: [],
  achievements: [],
  certifications: [],
  careerGoals: "",
  targetIndustry: "",
  interests: [],
  values: [],
};

export function PersonalBrandArchitect() {
  const [currentStep, setCurrentStep] = React.useState<AppStep>("input");
  const [userProfile, setUserProfile] = React.useState<UserProfile>(DEFAULT_USER_PROFILE);

  const {
    generationStatus,
    generatedContent,
    generateAllContent,
    reset: resetBrandGeneration,
  } = useBrandGeneration();

  const {
    status: avatarStatus,
    imageUrl: avatarUrl,
    generateAvatar,
    setWaiting,
    reset: resetAvatar,
  } = useAvatarGeneration();

  // Check if form is valid
  const isFormValid = React.useMemo(() => {
    return (
      userProfile.university.trim() !== "" &&
      userProfile.major.trim() !== "" &&
      (userProfile.technicalSkills.length > 0 || userProfile.softSkills.length > 0)
    );
  }, [userProfile]);

  // Handle form submission
  const handleSubmit = async () => {
    if (!isFormValid) return;

    setCurrentStep("generating");
    
    // Set avatar to waiting state
    setWaiting();

    // Start all text generations in parallel
    generateAllContent(userProfile);
  };

  // Generate avatar after text content is complete
  React.useEffect(() => {
    if (
      currentStep === "generating" &&
      generationStatus.linkedinBio === "completed" &&
      generationStatus.brandTagline === "completed" &&
      generationStatus.valueProposition === "completed" &&
      generationStatus.strengthsNarrative === "completed" &&
      avatarStatus.status === "waiting"
    ) {
      // Generate avatar with the generated content
      generateAvatar(userProfile, {
        tagline: generatedContent.brandTagline,
        valueProposition: generatedContent.valueProposition,
        strengths: generatedContent.strengthsNarrative,
      });
    }
  }, [currentStep, generationStatus, avatarStatus.status, generatedContent, userProfile, generateAvatar]);

  // Check if all generations are complete
  const isAllComplete = React.useMemo(() => {
    const textComplete =
      generationStatus.linkedinBio === "completed" &&
      generationStatus.elevatorPitch === "completed" &&
      generationStatus.valueProposition === "completed" &&
      generationStatus.strengthsNarrative === "completed" &&
      generationStatus.brandTagline === "completed";

    const avatarComplete = avatarStatus.status === "completed" || avatarStatus.status === "error";

    return textComplete && avatarComplete;
  }, [generationStatus, avatarStatus]);

  // Move to results when complete
  React.useEffect(() => {
    if (isAllComplete && currentStep === "generating") {
      setCurrentStep("results");
    }
  }, [isAllComplete, currentStep]);

  // Handle reset
  const handleReset = () => {
    setCurrentStep("input");
    setUserProfile(DEFAULT_USER_PROFILE);
    resetBrandGeneration();
    resetAvatar();
  };

  // Handle avatar retry
  const handleAvatarRetry = () => {
    generateAvatar(userProfile, {
      tagline: generatedContent.brandTagline,
      valueProposition: generatedContent.valueProposition,
      strengths: generatedContent.strengthsNarrative,
    });
  };

  // Generated brand object for card preview
  const generatedBrand: GeneratedBrand = {
    linkedinBio: generatedContent.linkedinBio,
    elevatorPitch: generatedContent.elevatorPitch,
    valueProposition: generatedContent.valueProposition,
    strengthsNarrative: generatedContent.strengthsNarrative,
    brandTagline: generatedContent.brandTagline,
    avatarUrl,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      <ProgressIndicator currentStep={currentStep} />

      <main className="container mx-auto px-4 py-8">
        {/* Input Step */}
        {currentStep === "input" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                Buat Personal Brand Anda
              </h2>
              <p className="text-muted-foreground text-lg">
                Lengkapi informasi di bawah untuk menghasilkan personal branding kit profesional
              </p>
            </div>

            {/* Form Sections */}
            <AcademicSection
              university={userProfile.university}
              major={userProfile.major}
              degreeLevel={userProfile.degreeLevel}
              onUniversityChange={(value) =>
                setUserProfile((p) => ({ ...p, university: value }))
              }
              onMajorChange={(value) =>
                setUserProfile((p) => ({ ...p, major: value }))
              }
              onDegreeLevelChange={(value) =>
                setUserProfile((p) => ({ ...p, degreeLevel: value as DegreeLevel }))
              }
            />

            <SkillsSection
              technicalSkills={userProfile.technicalSkills}
              softSkills={userProfile.softSkills}
              onTechnicalSkillsChange={(skills) =>
                setUserProfile((p) => ({ ...p, technicalSkills: skills }))
              }
              onSoftSkillsChange={(skills) =>
                setUserProfile((p) => ({ ...p, softSkills: skills }))
              }
            />

            <AchievementsSection
              achievements={userProfile.achievements}
              certifications={userProfile.certifications}
              onAchievementsChange={(achievements) =>
                setUserProfile((p) => ({ ...p, achievements }))
              }
              onCertificationsChange={(certifications) =>
                setUserProfile((p) => ({ ...p, certifications }))
              }
            />

            <GoalsSection
              careerGoals={userProfile.careerGoals}
              targetIndustry={userProfile.targetIndustry}
              onCareerGoalsChange={(value) =>
                setUserProfile((p) => ({ ...p, careerGoals: value }))
              }
              onTargetIndustryChange={(value) =>
                setUserProfile((p) => ({ ...p, targetIndustry: value }))
              }
            />

            <InterestsSection
              interests={userProfile.interests}
              values={userProfile.values}
              onInterestsChange={(interests) =>
                setUserProfile((p) => ({ ...p, interests }))
              }
              onValuesChange={(values) =>
                setUserProfile((p) => ({ ...p, values }))
              }
            />

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <Button
                size="lg"
                onClick={handleSubmit}
                disabled={!isFormValid}
                className="gap-2 h-14 px-8 text-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                <SparklesIcon className="size-6" />
                Generate My Brand
              </Button>
            </div>

            {!isFormValid && (
              <p className="text-center text-base text-muted-foreground">
                Lengkapi universitas, jurusan, dan minimal satu keahlian untuk melanjutkan
              </p>
            )}
          </div>
        )}

        {/* Generating Step */}
        {currentStep === "generating" && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
                <LoaderIcon className="size-10 animate-spin text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-3">Membuat Personal Brand Anda...</h2>
              <p className="text-muted-foreground text-lg">
                AI sedang menghasilkan konten branding profesional untuk Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LinkedInBio
                content={generatedContent.linkedinBio}
                status={generationStatus.linkedinBio}
              />
              <ElevatorPitch
                content={generatedContent.elevatorPitch}
                status={generationStatus.elevatorPitch}
              />
              <ValueProposition
                content={generatedContent.valueProposition}
                status={generationStatus.valueProposition}
              />
              <StrengthsNarrative
                content={generatedContent.strengthsNarrative}
                status={generationStatus.strengthsNarrative}
              />
              <BrandTagline
                content={generatedContent.brandTagline}
                status={generationStatus.brandTagline}
              />
              <CreativeAvatar
                imageUrl={avatarUrl}
                status={avatarStatus}
                onRetry={handleAvatarRetry}
              />
            </div>
          </div>
        )}

        {/* Results Step */}
        {currentStep === "results" && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">Personal Brand Anda Siap!</h2>
              <p className="text-muted-foreground text-lg">
                Berikut adalah personal branding kit profesional yang dihasilkan AI
              </p>
            </div>

            {/* Output Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <LinkedInBio
                content={generatedContent.linkedinBio}
                status={generationStatus.linkedinBio}
              />
              <ElevatorPitch
                content={generatedContent.elevatorPitch}
                status={generationStatus.elevatorPitch}
              />
              <ValueProposition
                content={generatedContent.valueProposition}
                status={generationStatus.valueProposition}
              />
              <StrengthsNarrative
                content={generatedContent.strengthsNarrative}
                status={generationStatus.strengthsNarrative}
              />
              <BrandTagline
                content={generatedContent.brandTagline}
                status={generationStatus.brandTagline}
              />
              <CreativeAvatar
                imageUrl={avatarUrl}
                status={avatarStatus}
                onRetry={handleAvatarRetry}
              />
            </div>

            {/* Brand Card Preview */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold mb-4">Preview Brand Card</h3>
              <BrandCardPreview profile={userProfile} brand={generatedBrand} />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <BrandCardExport profile={userProfile} brand={generatedBrand} />
              <Button variant="outline" size="lg" onClick={handleReset} className="gap-2 h-14 px-6 text-base">
                <RefreshCwIcon className="size-5" />
                Mulai Ulang
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-16 py-8 text-center bg-muted/30">
        <p className="text-base text-muted-foreground">
          Personal Brand Architect — Dibuat dengan AI untuk mahasiswa Indonesia
        </p>
      </footer>
    </div>
  );
}
