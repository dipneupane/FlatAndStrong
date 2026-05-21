import axios from "axios";
import type { ApiAuthenticationResponse, ApiAuthenticationResponseData } from "@/types";

const RENEW_ENDPOINT = "/Account/renewToken";

export async function refreshAccessToken(
  refreshToken: string
): Promise<ApiAuthenticationResponseData | null> {
  const baseUrl = process.env.NEXT_PUBLIC_FNS_API_URL;
  if (!baseUrl) {
    console.error("[Auth] NEXT_PUBLIC_FNS_API_URL is not set");
    return null;
  }

  try {
    const res = await axios.post<ApiAuthenticationResponse>(
      `${baseUrl}${RENEW_ENDPOINT}`,
      { RefreshToken: refreshToken },
      { timeout: 10000 }
    );

    if (res.data?.succeeded && res.data?.data) {
      return res.data.data;
    }
    return null;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        console.warn("[Auth] Refresh token rejected (expired or revoked)");
      } else {
        console.error("[Auth] Refresh token request failed:", {
          status: error.response?.status,
          message: error.message,
        });
      }
    } else {
      console.error("[Auth] Unexpected error refreshing token", error);
    }
    return null;
  }
}

export function isAccessTokenExpired(expires: string | number | undefined): boolean {
  if (!expires) return true;
  const expiryTime =
    typeof expires === "string" ? new Date(expires).getTime() : expires * 1000;
  return Date.now() >= expiryTime;
}
