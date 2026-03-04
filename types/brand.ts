// User input profile for personal brand generation
export interface UserProfile {
  // Academic background
  university: string;
  major: string;
  degreeLevel: DegreeLevel;

  // Skills
  technicalSkills: string[];
  softSkills: string[];

  // Achievements
  achievements: string[];
  certifications: string[];

  // Career goals
  careerGoals: string;
  targetIndustry: string;

  // Personal attributes
  interests: string[];
  values: string[];
}

export type DegreeLevel = "D3" | "D4" | "S1" | "S2" | "S3";

// Generated brand content
export interface GeneratedBrand {
  linkedinBio: string;
  elevatorPitch: string;
  valueProposition: string;
  strengthsNarrative: string;
  brandTagline: string;
  avatarUrl: string | null; // Creative avatar with background
}

// Generation status for each output type
export type GenerationStatus = "idle" | "loading" | "streaming" | "completed" | "error";

export interface GenerationState {
  linkedinBio: GenerationStatus;
  elevatorPitch: GenerationStatus;
  valueProposition: GenerationStatus;
  strengthsNarrative: GenerationStatus;
  brandTagline: GenerationStatus;
  avatar: AvatarStatus;
}

export interface AvatarStatus {
  status: "idle" | "waiting" | "pending" | "completed" | "error";
  taskId?: string;
}

// App step state
export type AppStep = "input" | "generating" | "results";

// API request/response types
export interface GenerateBrandRequest {
  userData: UserProfile;
  outputType: "linkedinBio" | "elevatorPitch" | "valueProposition" | "strengthsNarrative" | "brandTagline" | "all";
}

export interface GenerateAvatarRequest {
  userData: UserProfile;
  brandContent: {
    tagline: string;
    valueProposition: string;
    strengths: string;
  };
}

export interface GenerateAvatarResponse {
  taskId: string;
  status: "pending";
}

export interface AvatarStatusResponse {
  status: "pending" | "completed" | "failed";
  imageUrl?: string;
  error?: string;
}

// Form section validation
export interface FormValidation {
  isValid: boolean;
  errors: Record<string, string>;
}
