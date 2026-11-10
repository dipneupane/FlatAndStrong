import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import type { IconType } from "react-icons";
import { BrandLogo } from "@/components/landing/brand-logo";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Contact Us — Flat&Strong",
  description:
    "Get in touch with Flat&Strong by phone, email, or on Facebook, LinkedIn and Instagram.",
};

/** Public contact page. Linked from the site footer. */

type ContactItem = {
  label: string;
  value: string;
  href: string;
  icon: IconType;
  external?: boolean;
};

const DIRECT: ContactItem[] = [
  {
    label: "Phone",
    value: "+977-9840071757",
    href: "tel:+9779840071757",
    icon: Phone,
  },
  {
    label: "Email",
    value: "flatandstrong@gmail.com",
    href: "mailto:flatandstrong@gmail.com",
    icon: Mail,
  },
];

const SOCIAL: ContactItem[] = [
  {
    label: "Facebook",
    value: "facebook.com/flatandstrong",
    href: "https://www.facebook.com/flatandstrong",
    icon: FaFacebookF,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/company/flatandstrong",
    href: "https://www.linkedin.com/company/flatandstrong",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Instagram",
    value: "instagram.com/flatandstrong",
    href: "https://www.instagram.com/flatandstrong",
    icon: FaInstagram,
    external: true,
  },
];

function ContactCard({ item }: { item: ContactItem }) {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      {...(item.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-fs-card transition hover:border-fs-yellow-deep"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-fs-yellow-soft text-fs-black transition group-hover:bg-fs-yellow">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500">
          {item.label}
        </span>
        <span className="mt-0.5 block break-words font-medium text-fs-black">
          {item.value}
        </span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-dvh bg-neutral-50 text-fs-black">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" aria-label="Flat&Strong home">
            <BrandLogo size={32} />
          </Link>
          <Link
            href="/"
            className="text-sm text-neutral-500 transition hover:text-fs-black"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-6 leading-relaxed text-neutral-700">
          Have a question, feedback, or need help with your account? Reach out
          to the Flat&Strong team — we&apos;d love to hear from you.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">Get in touch</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {DIRECT.map((item) => (
              <ContactCard key={item.label} item={item} />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">Follow us</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {SOCIAL.map((item) => (
              <ContactCard key={item.label} item={item} />
            ))}
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
