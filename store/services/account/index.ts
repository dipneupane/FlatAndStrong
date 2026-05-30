import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";
import type { WizardData } from "@/components/onboarding/types";
import type { SignUpByEmailRequest } from "./types";

const accountBaseQuery = fetchBaseQuery({
  baseUrl:
    process.env.NEXT_PUBLIC_ACCOUNT_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "/api",
});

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
      genderId: data.genderId,
      languageId: data.languageId,
      measurementUnitId: data.measurementUnitId,
      fitnessLevelId: data.fitnessLevelId,
      fitnessGoalId: data.fitnessGoalId,
      sessionDurationInMinutes: data.duration,
      userTimeZone,
      workoutTime: `${data.preferredTime}:00`,
      dayIds: data.dayIds,
      equipmentIds: data.equipmentIds,
      contraindicationIds: data.contraindicationIds,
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
