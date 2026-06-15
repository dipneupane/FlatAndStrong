export type ScreenId =
  | "welcome" | "gender" | "age_range" | "height" | "weight"
  | "fitness_level" | "fitness_goal" | "duration" | "workout_days"
  | "workout_time" | "equipment" | "injuries" | "measurement" | "language"
  | "review" | "create_account";

export interface ScreenDef {
  id:       ScreenId;
  emoji:    string;
  title:    string;
  subtitle: string;
}

export const ALL_SCREENS: ScreenDef[] = [
  { id: "welcome",        emoji: "💪", title: "Let's build your perfect plan",   subtitle: "A few quick questions — we'll create a workout programme designed exactly for you." },
  { id: "gender",         emoji: "👤", title: "What's your gender?",              subtitle: "This helps us personalise your workout plan." },
  { id: "age_range",      emoji: "🎂", title: "How old are you?",                subtitle: "We'll calibrate intensity and recovery to match your age." },
  { id: "height",         emoji: "📏", title: "What's your height?",              subtitle: "Used to calculate the right bodyweight ratios." },
  { id: "weight",         emoji: "⚖️",  title: "What's your weight?",             subtitle: "Used to personalise load recommendations." },
  { id: "fitness_level",  emoji: "🏃", title: "Current fitness level?",          subtitle: "Be honest — we'll build the right challenge." },
  { id: "fitness_goal",   emoji: "🎯", title: "What's your goal?",               subtitle: "Tell us what you're working towards." },
  { id: "duration",       emoji: "⏱️", title: "Session duration?",               subtitle: "How long can you dedicate per session?" },
  { id: "workout_days",   emoji: "📅", title: "Which days will you train?",      subtitle: "Select all the days that work for you." },
  { id: "workout_time",   emoji: "🕐", title: "Preferred workout time?",         subtitle: "When do you like to train?" },
  { id: "equipment",      emoji: "🏋️", title: "Available equipment?",            subtitle: "Select everything you have access to." },
  { id: "injuries",       emoji: "🩺", title: "Any injuries or limitations?",    subtitle: "We'll safely work around them." },
  { id: "measurement",    emoji: "📐", title: "Measurement system?",             subtitle: "Choose how you'd like to see measurements." },
  { id: "language",       emoji: "🌍", title: "Preferred language?",             subtitle: "We'll show your plan in this language." },
  { id: "review",         emoji: "✅", title: "Looking good!",                     subtitle: "Here's a summary of your profile." },
  { id: "create_account", emoji: "🔐", title: "Almost there!",                    subtitle: "Save your personalised plan by creating a free account." },
];

// Single-select screens where choosing auto-advances to the next screen
export const AUTO_ADVANCE_SCREENS: ScreenId[] = [
  "gender", "age_range", "fitness_level", "fitness_goal",
  "duration", "workout_time", "measurement", "language",
];

export interface StepData {
  genderId:            number | null;
  ageRangeId:          number | null;
  heightInCm:          number;
  weightInKg:          number;
  languageId:          number | null;
  measurementUnitId:   number;
  fitnessLevelId:      number | null;
  fitnessGoalId:       number | null;
  sessionDuration:     number;
  workoutTime:         { hour: number; minute: number };
  dayIds:              number[];
  equipmentIds:        number[];
  contraindicationIds: number[];
  email:               string;
  password:            string;
  confirmPassword:     string;
  acceptTerms:         boolean;
}

export const DEFAULT_STEP_DATA: StepData = {
  genderId:            null,
  ageRangeId:          null,
  heightInCm:          170,
  weightInKg:          70,
  languageId:          null,
  measurementUnitId:   0,
  fitnessLevelId:      null,
  fitnessGoalId:       null,
  sessionDuration:     45,
  workoutTime:         { hour: 7, minute: 0 },
  dayIds:              [],
  equipmentIds:        [],
  contraindicationIds: [-1],
  email:               "",
  password:            "",
  confirmPassword:     "",
  acceptTerms:         false,
};

export const NONE_ID = -1;
