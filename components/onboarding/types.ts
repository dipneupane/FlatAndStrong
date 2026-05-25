/**
 * Wizard state — kept flat and serializable so it can move to URL state,
 * sessionStorage or a server payload without restructuring.
 */
export type Gender = "male" | "female" | "other";
export type Language = "en" | "ne";
export type Units = "metric" | "imperial";

export type FitnessLevel = "beginner" | "intermediate" | "advanced";
export type Goal =
  | "fat-loss"
  | "muscle-gain"
  | "strength"
  | "endurance"
  | "general"
  | "mobility";

export type Equipment =
  | "bodyweight"
  | "dumbbells"
  | "kettlebells"
  | "band"
  | "gym";

export type Injury =
  | "knee"
  | "back"
  | "shoulder"
  | "ankle"
  | "neck"
  | "wrist"
  | "elbow";

export type WeekDay = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";

export type SessionDuration = 20 | 30 | 45 | 60 | 90 | 120;

export interface WizardData {
  gender: Gender;
  language: Language;
  units: Units;
  level: FitnessLevel;
  goal: Goal;
  duration: SessionDuration;
  days: WeekDay[];
  preferredTime: string; // HH:MM (24h)
  equipment: Equipment[];
  injuries: Injury[]; // empty array == "none"
  account: {
    email: string;
    acceptTerms: boolean;
  };
}

export const DEFAULT_WIZARD_DATA: WizardData = {
  gender: "male",
  language: "en",
  units: "metric",
  level: "beginner",
  goal: "muscle-gain",
  duration: 30,
  days: ["sun", "mon", "wed", "fri", "sat"],
  preferredTime: "07:00",
  equipment: ["bodyweight", "gym"],
  injuries: [],
  account: { email: "", acceptTerms: false },
};

/** Total assessment steps the progress bar fills across. */
export const ASSESSMENT_STEPS = 5;
/** All wizard steps in order. */
export const TOTAL_STEPS = 7;

export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;
