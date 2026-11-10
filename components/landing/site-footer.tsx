import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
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
          <a href="/contact" className="hover:text-fs-black">
            Contact
          </a>
          <a
            href="mailto:flatandstrong@absolvis.com"
            className="hover:text-fs-black"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
