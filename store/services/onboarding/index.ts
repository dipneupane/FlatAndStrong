import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import type { UpdateProfileRequest, UpdateProfileResponse } from "./types";

export const onboardingApi = createApi({
  reducerPath: "onboardingApi",
  baseQuery,
  endpoints: (builder) => ({
    updateProfile: builder.mutation<ApiResponse<UpdateProfileResponse>, UpdateProfileRequest>({
      query: (body) => ({
        url: "/Account/profile",
        method: "PUT",
        body,
      }),
    }),
  }),
});

export const { useUpdateProfileMutation } = onboardingApi;
