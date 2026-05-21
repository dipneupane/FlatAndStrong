import { auth } from "@/auth";
import { isAuthorizedRole } from "@/lib/constants/role-permission-constant";
import { NextResponse } from "next/server";

const AUTH_ROUTES = ["/login", "/unauthorized"];

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function isProtectedRoute(pathname: string) {
  return (
    !isAuthRoute(pathname) &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/_next")
  );
}

export const proxy = auth((req) => {
  const { pathname, origin } = req.nextUrl;
  const session = req.auth;

  if (
    session &&
    (session as { error?: string }).error === "RefreshTokenError" &&
    !isAuthRoute(pathname)
  ) {
    const loginUrl = new URL("/login", origin);
    loginUrl.searchParams.set("error", "SessionExpired");
    return NextResponse.redirect(loginUrl);
  }

  const token = session?.accessToken;
  const hasSessionError = (session as { error?: string })?.error === "RefreshTokenError";
  const isAuthenticated = !!token && !hasSessionError;

  if (isAuthenticated && isAuthRoute(pathname) && pathname !== "/unauthorized") {
    return NextResponse.redirect(new URL("/", origin));
  }

  if (!isAuthenticated && isProtectedRoute(pathname)) {
    const loginUrl = new URL("/login", origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthenticated && isProtectedRoute(pathname)) {
    const accessToken = session?.accessToken;
    if (!accessToken) {
      return NextResponse.redirect(
        new URL("/unauthorized?error=unauthorized_role", origin)
      );
    }
  }

  const response = NextResponse.next();
  response.headers.set("x-pathname", pathname);
  return response;
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
