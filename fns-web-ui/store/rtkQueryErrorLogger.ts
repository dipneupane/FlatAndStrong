import { isRejectedWithValue } from "@reduxjs/toolkit";
import type { Middleware, MiddlewareAPI } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { toast } from "sonner";
const SKIP_STATUS_CODES = [401, 404];

function isFetchBaseQueryError(err: unknown): err is FetchBaseQueryError {
  return typeof err === "object" && err != null && "status" in err;
}

function getErrorMessage(err: unknown): string {
  if (!err || typeof err !== "object") return "Something went wrong";
  if (isFetchBaseQueryError(err) && err.data) {
    const data = err.data as Record<string, unknown>;
    const firstMessage = Array.isArray(data.messages) ? data.messages[0] : undefined;
    const message = typeof data.message === "string" ? data.message : undefined;
    return (firstMessage as string) ?? message ?? "Something went wrong";
  }
  if ("message" in err && typeof (err as { message: unknown }).message === "string") {
    return (err as { message: string }).message;
  }
  return "Something went wrong";
}

export const rtkQueryErrorLogger: Middleware =
  (_api: MiddlewareAPI) => (next) => (action) => {
    if (isRejectedWithValue(action)) {
      const err = action.payload ?? action.error;
      const status = isFetchBaseQueryError(err) && typeof err.status === "number"
        ? err.status
        : 0;
      if (SKIP_STATUS_CODES.includes(status)) return next(action);
      toast.error(getErrorMessage(err));
    }
    return next(action);
  };
