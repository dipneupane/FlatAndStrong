import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";
import type { SignUpByEmailRequest, SignUpByGoogleRequest } from "./types";

const accountBaseQuery = fetchBaseQuery({
  baseUrl:
    process.env.NEXT_PUBLIC_ACCOUNT_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "/api",
});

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
    signUpByGoogle: builder.mutation<ApiResponse<{ accessToken?: string; token?: string }>, SignUpByGoogleRequest>({
      query: (body) => ({
        url: "/Account/SignUpByGoogle",
        method: "POST",
        body,
      }),
    }),
    // True when an account already uses this email (checked before creating one).
    isEmailAlreadyExist: builder.query<ApiResponse<boolean>, string>({
      query: (email) => ({
        url: `/Account/IsEmailAlreadyExist?email=${encodeURIComponent(email)}`,
        method: "GET",
      }),
    }),
    signInByGoogle: builder.query<ApiResponse<{ accessToken?: string; token?: string }>, string>({
      query: (idToken) => ({
        url: `/Account/SignInByGoogle?idToken=${encodeURIComponent(idToken)}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useSignUpByEmailMutation,
  useSignUpByGoogleMutation,
  useLazySignInByGoogleQuery,
  useLazyIsEmailAlreadyExistQuery,
} = accountApi;
