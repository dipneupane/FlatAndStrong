export interface ApiResponse<T> {
  messages: string[];
  succeeded: boolean;
  data: T;
  totalRowsCount: number | null;
  code: number;
}

export interface ApiAuthenticationResponseData {
  accessToken: string;
  refreshToken: string;
}

export type ApiAuthenticationResponse =
  ApiResponse<ApiAuthenticationResponseData>;
