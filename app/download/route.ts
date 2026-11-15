import { NextResponse, type NextRequest } from "next/server";
import { STORE_LINKS } from "@/components/landing/store-badges";

// One link (and QR code) for the app: iPhones / iPads go to the App Store, Android to Google Play,
// anything else to the home page's "Get the app" section.
export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (/iPhone|iPad|iPod/i.test(ua)) return NextResponse.redirect(STORE_LINKS.appStore);
  if (/Android/i.test(ua)) return NextResponse.redirect(STORE_LINKS.googlePlay);
  return NextResponse.redirect(new URL("/#get-the-app", req.url));
}
