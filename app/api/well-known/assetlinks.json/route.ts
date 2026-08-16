import { NextResponse } from "next/server";

export const dynamic = "force-static";

// Android App Links verification file. Reached via rewrite from
// /.well-known/assetlinks.json (configured in next.config.ts).
//
// Replace the sha256_cert_fingerprints array with the SHA256 fingerprint(s)
// of your app signing certificate. To get it from EAS:
//   eas credentials -p android
// Once the app is uploaded to Play Console, also list the Play App Signing
// fingerprint here (Play Console → Setup → App Integrity → App Signing).
export function GET() {
  const body = [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "com.absolvis.flatandstrong",
        sha256_cert_fingerprints: [
          "REPLACE_WITH_SHA256_FINGERPRINT_FROM_eas_credentials",
        ],
      },
    },
  ];

  return new NextResponse(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
