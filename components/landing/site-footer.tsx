import Link from "next/link";
import { AppDownload } from "./app-download";
import { BrandLogo } from "./brand-logo";

/** Site footer, with the "Get the app" band above it. */
export function SiteFooter() {
  return (
    <>
      <AppDownload />
      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-500 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo size={28} />
            <span>© {new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privacy-policy" className="hover:text-fs-black">
              Privacy
            </a>
            <a href="/terms-conditions" className="hover:text-fs-black">
              Terms
            </a>
            <Link href="/#get-the-app" className="hover:text-fs-black">
              Get the app
            </Link>
            <a href="/contact" className="hover:text-fs-black">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
