export type ScreenId =
  | "welcome" | "fitness_goal" | "fitness_level" | "training_experience"
  | "training_style" | "gender" | "age_range" | "measurement" | "height"
  | "weight" | "equipment" | "workout_days" | "duration" | "workout_time"
  | "injuries" | "review" | "sign_up_method" | "create_account";

export interface ScreenDef {
  id:       ScreenId;
  emoji:    string;
  title:    string;
  subtitle: string;
}

// Order, emoji and copy are identical to the Flat&Strong mobile onboarding
// (Fns-Mobile/app/auth/user-onboarding.tsx + locales/en.json "onboarding").
export const ALL_SCREENS: ScreenDef[] = [
  { id: "welcome",             emoji: "💪", title: "Let's Create Your Personalized Fitness Plan", subtitle: "Tell us a little about yourself. We'll craft a training programme made for you." },
  { id: "fitness_goal",        emoji: "🎯", title: "What's Your Goal?",              subtitle: "Tell us what you're working towards." },
  { id: "fitness_level",       emoji: "🏃", title: "Current Fitness Level?",         subtitle: "Be honest — we'll build the right challenge." },
  { id: "training_experience", emoji: "📈", title: "Training Experience?",           subtitle: "How long have you trained? This calibrates your starting weights." },
  { id: "training_style",      emoji: "🧩", title: "Training Style?",                subtitle: "How do you want your week structured?" },
  { id: "gender",              emoji: "👤", title: "What's Your Gender?",            subtitle: "This helps us personalise your training." },
  { id: "age_range",           emoji: "🎂", title: "How Old Are You?",               subtitle: "Age shapes your recovery and intensity." },
  { id: "measurement",         emoji: "📐", title: "Preferred Measurement Unit?",    subtitle: "Pick the units you're most comfortable with." },
  { id: "height",              emoji: "📏", title: "What's Your Height?",            subtitle: "Used to calculate your personalised metrics." },
  { id: "weight",              emoji: "⚖️", title: "What's Your Weight?",            subtitle: "We'll use this to calibrate your plan." },
  { id: "equipment",           emoji: "🏋️", title: "Available Equipment?",           subtitle: "Select everything you have access to." },
  { id: "workout_days",        emoji: "📅", title: "Select Your Workout Days?",      subtitle: "Select all the days that work for you." },
  { id: "duration",            emoji: "⏱️", title: "Session Duration?",              subtitle: "How long can you dedicate per session?" },
  { id: "workout_time",        emoji: "🕐", title: "Preferred Workout Time?",        subtitle: "What time do you like to train?" },
  { id: "injuries",            emoji: "🩺", title: "Any Injuries or Limitations?",   subtitle: "We'll safely work around them." },
  { id: "review",              emoji: "",   title: "You're all set ✅",               subtitle: "Here's your setup, at a glance." },
  { id: "sign_up_method",      emoji: "🔐", title: "Create your Account",            subtitle: "Choose how you'd like to save your plan." },
  { id: "create_account",      emoji: "📧", title: "Sign up with Email",             subtitle: "Enter your details to create a free account." },
];

export interface StepData {
  genderId:             number | null;
  ageRangeId:           number | null;
  heightInCm:           number;   // stored in the currently-selected unit (cm or total inches)
  weightInKg:           number;   // stored in the currently-selected unit (kg or lb)
  languageId:           number | null; // defaulted silently from the browser locale (no visible step)
  measurementUnitId:    number;   // 1 = metric, 2 = imperial
  fitnessLevelId:       number | null;
  fitnessGoalId:        number | null;
  trainingStyleId:      number | null;
  trainingExperienceId: number | null;
  sessionDuration:      number;
  workoutTime:          { hour: number; minute: number };
  dayIds:               number[];
  equipmentIds:         number[];
  contraindicationIds:  number[];
  email:                string;
  password:             string;
  confirmPassword:      string;
}

export const DEFAULT_STEP_DATA: StepData = {
  genderId:             null,
  ageRangeId:           null,
  heightInCm:           170,
  weightInKg:           70,
  languageId:           null,
  measurementUnitId:    1,
  fitnessLevelId:       null,
  fitnessGoalId:        null,
  trainingStyleId:      null,
  trainingExperienceId: null,
  sessionDuration:      45,
  workoutTime:          { hour: 7, minute: 0 },
  dayIds:               [],
  equipmentIds:         [],
  contraindicationIds:  [-1],
  email:                "",
  password:             "",
  confirmPassword:      "",
};

export const NONE_ID = -1;

// ── Height / weight ruler configs, keyed by measurement unit ────────────────────
export interface RulerConfig {
  min:        number;
  max:        number;
  unit:       string;
  majorEvery: number;
  labelEvery: number;
  default:    number;
  format?:    (v: number) => string;
}

export const HEIGHT_METRIC: RulerConfig   = { min: 120, max: 220, unit: "cm", majorEvery: 10, labelEvery: 20, default: 170 };
export const HEIGHT_IMPERIAL: RulerConfig = { min: 48,  max: 90,  unit: "",   majorEvery: 12, labelEvery: 12, default: 65,
  format: (v) => `${Math.floor(v / 12)}'${v % 12}"` };
export const WEIGHT_METRIC: RulerConfig   = { min: 30,  max: 200, unit: "kg", majorEvery: 10, labelEvery: 20, default: 70 };
export const WEIGHT_IMPERIAL: RulerConfig = { min: 66,  max: 440, unit: "lb", majorEvery: 10, labelEvery: 50, default: 154 };

/** Convert stored ruler values to canonical metric for the API payload. */
export function toCm(value: number, unitId: number): number {
  return unitId === 2 ? Math.round(value * 2.54 * 10) / 10 : value;
}
export function toKg(value: number, unitId: number): number {
  return unitId === 2 ? Math.round(value * 0.453592 * 10) / 10 : value;
}

// Same rules (and messages) as the mobile app's utils/validators.ts.
export const validators = {
  email(email: string): string {
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email";
    return "";
  },
  password(password: string): string {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
    if (!/[0-9]/.test(password)) return "Password must contain a number";
    return "";
  },
  confirmPassword(password: string, confirm: string): string {
    if (!confirm) return "Please confirm your password";
    if (password !== confirm) return "Passwords do not match";
    return "";
  },
};
