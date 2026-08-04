import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-500 sm:px-6">
        <div className="flex items-center gap-3">
          <BrandLogo size={28} />
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div className="flex gap-6">
          <a href="/privacy-policy" className="hover:text-fs-black">
            Privacy
          </a>
          <a href="#" className="hover:text-fs-black">
            Terms
          </a>
          <a href="#" className="hover:text-fs-black">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
