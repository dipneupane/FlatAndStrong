import { auth } from "@/auth";
import { NextResponse } from "next/server";

/** Routes that are never gated (auth screens). */
const AUTH_ROUTES = [
  "/login",
  "/unauthorized",
  // Email-link landing pages — reached by anonymous users from their inbox.
  "/auth/reset-password",
  "/auth/confirm-email",
];

/**
 * Public marketing/onboarding routes — anonymous visitors can hit these
 * without being bounced to /login. Authenticated users can hit them too.
 */
const PUBLIC_ROUTES = [
  "/",
  "/onboarding",
  "/partners",
  "/privacy-policy",
  "/terms-conditions",
  "/contact",
  "/download", // redirects to the right app store
];

function matches(pathname: string, routes: string[]) {
  return routes.some(
    (route) =>
      pathname === route ||
      (route !== "/" && pathname.startsWith(`${route}/`)),
  );
}

const isAuthRoute = (pathname: string) => matches(pathname, AUTH_ROUTES);
const isPublicRoute = (pathname: string) => matches(pathname, PUBLIC_ROUTES);

function isProtectedRoute(pathname: string) {
  return (
    !isAuthRoute(pathname) &&
    !isPublicRoute(pathname) &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/_next")
  );
}

export const proxy = auth((req) => {
  const { pathname, origin } = req.nextUrl;
  const session = req.auth;

  // Expired refresh tokens always bounce to login (with a notice flag).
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
  const hasSessionError =
    (session as { error?: string })?.error === "RefreshTokenError";
  const isAuthenticated = !!token && !hasSessionError;

  // Signed-in users hitting /login -> send them to the dashboard.
  if (isAuthenticated && isAuthRoute(pathname) && pathname !== "/unauthorized") {
    return NextResponse.redirect(new URL("/dashboard", origin));
  }

  // Anonymous users hitting a protected route -> bounce to /login.
  if (!isAuthenticated && isProtectedRoute(pathname)) {
    const loginUrl = new URL("/login", origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Sanity check: protected route reached with a session but no token.
  if (isAuthenticated && isProtectedRoute(pathname) && !token) {
    return NextResponse.redirect(
      new URL("/unauthorized?error=unauthorized_role", origin),
    );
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
