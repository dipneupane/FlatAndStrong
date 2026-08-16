import { NextResponse } from "next/server";

export const dynamic = "force-static";

// Apple Universal Links file. Reached via rewrite from
// /.well-known/apple-app-site-association (configured in next.config.ts).
// Must be served as application/json with no redirects.
//
// Replace TEAMID with your Apple Developer Team ID (found in
// developer.apple.com → Membership). The bundle identifier here MUST match
// ios.bundleIdentifier in Fns-Mobile/app.json (com.absolvis.flatandstrong).
export function GET() {
  const body = {
    applinks: {
      apps: [],
      details: [
        {
          appID: "TEAMID.com.absolvis.flatandstrong",
          paths: [
            "/auth/reset-password",
            "/auth/reset-password?*",
            "/auth/confirm-email",
            "/auth/confirm-email?*",
          ],
        },
      ],
    },
  };

  return new NextResponse(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
