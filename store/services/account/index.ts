import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";
import type { SignUpByEmailRequest } from "./types";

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
  }),
});

export const { useSignUpByEmailMutation } = accountApi;
