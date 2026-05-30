export type SessionDuration = 20 | 30 | 45 | 60 | 90 | 120;

export interface WizardData {
  genderId: number;
  languageId: number;
  measurementUnitId: number;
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
  fitnessLevelId: 0,
  fitnessGoalId: 0,
  duration: 30,
  dayIds: [],
  preferredTime: "07:00",
  equipmentIds: [],
  contraindicationIds: [],
  account: { email: "", acceptTerms: false },
};

export const ASSESSMENT_STEPS = 5;
export const TOTAL_STEPS = 7;

export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;
