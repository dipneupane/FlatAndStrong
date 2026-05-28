import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";

const accountBaseQuery = fetchBaseQuery({
  baseUrl:
    process.env.NEXT_PUBLIC_ACCOUNT_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "/api",
});
import type { WizardData } from "@/components/onboarding/types";
import type { SignUpByEmailRequest } from "./types";

// IDs must match the values returned by the /Master/* endpoints.
const GENDER_ID: Record<string, number> = {
  male: 1,
  female: 2,
  other: 3,
};

const LANGUAGE_ID: Record<string, number> = {
  en: 1,
  ne: 2,
};

const UNIT_ID: Record<string, number> = {
  metric: 1,
  imperial: 2,
};

const LEVEL_ID: Record<string, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

const GOAL_ID: Record<string, number> = {
  "fat-loss": 1,
  "muscle-gain": 2,
  strength: 3,
  endurance: 4,
  general: 5,
  mobility: 6,
};

const DAY_ID: Record<string, number> = {
  sun: 1,
  mon: 2,
  tue: 3,
  wed: 4,
  thu: 5,
  fri: 6,
  sat: 7,
};

const EQUIPMENT_ID: Record<string, number> = {
  bodyweight: 1,
  dumbbells: 2,
  kettlebells: 3,
  band: 4,
  gym: 5,
};

const INJURY_ID: Record<string, number> = {
  knee: 1,
  back: 2,
  shoulder: 3,
  ankle: 4,
  neck: 5,
  wrist: 6,
  elbow: 7,
};

export function toSignUpPayload(
  data: WizardData,
  password: string,
): SignUpByEmailRequest {
  const userTimeZone =
    typeof window !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "UTC";

  return {
    email: data.account.email,
    password,
    preferences: {
      genderId: GENDER_ID[data.gender] ?? 0,
      languageId: LANGUAGE_ID[data.language] ?? 0,
      measurementUnitId: UNIT_ID[data.units] ?? 0,
      fitnessLevelId: LEVEL_ID[data.level] ?? 0,
      fitnessGoalId: GOAL_ID[data.goal] ?? 0,
      sessionDurationInMinutes: data.duration,
      userTimeZone,
      workoutTime: `${data.preferredTime}:00`,
      dayIds: data.days.map((d) => DAY_ID[d] ?? 0).filter(Boolean),
      equipmentIds: data.equipment.map((e) => EQUIPMENT_ID[e] ?? 0).filter(Boolean),
      contraindicationIds: data.injuries.map((i) => INJURY_ID[i] ?? 0).filter(Boolean),
    },
  };
}

export const accountApi = createApi({
  reducerPath: "accountApi",
  baseQuery: accountBaseQuery,
  endpoints: (builder) => ({
    signUpByEmail: builder.mutation<ApiResponse<null>, SignUpByEmailRequest>({
      query: (body) => ({
        url: "/Account/SignUpByEmail",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSignUpByEmailMutation } = accountApi;
