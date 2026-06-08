export type SessionDuration = 20 | 30 | 45 | 60 | 90 | 120;

export type AgeRange = "Under 18" | "18–25" | "26–35" | "36–45" | "46–55" | "56+";

export interface WizardData {
  genderId: number;
  languageId: number;
  measurementUnitId: number;
  ageRange: AgeRange | "";
  heightCm: number;
  weightKg: number;
  fitnessLevelId: number;
  fitnessGoalId: number;
  duration: SessionDuration;
  dayIds: number[];
  preferredTime: string; // HH:MM (24h)
  equipmentIds: number[];
  contraindicationIds: number[];
  account: {
    email: string;
    acceptTerms: boolean;
  };
}

export const DEFAULT_WIZARD_DATA: WizardData = {
  genderId: 0,
  languageId: 0,
  measurementUnitId: 0,
  ageRange: "",
  heightCm: 170,
  weightKg: 70,
  fitnessLevelId: 0,
  fitnessGoalId: 0,
  duration: 45,
  dayIds: [],
  preferredTime: "07:00",
  equipmentIds: [],
  contraindicationIds: [],
  account: { email: "", acceptTerms: false },
};

export const ASSESSMENT_STEPS = 6;
export const TOTAL_STEPS = 8;

export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
