import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/landing/brand-logo";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Flat&Strong",
  description:
    "How Flat&Strong collects, uses, and safeguards your personal and fitness data.",
};

/**
 * Public privacy policy. Content is kept identical to the Flat&Strong mobile
 * app's in-app Privacy Policy so the legal copy matches across platforms.
 * Required for Google Play / App Store listings and linked from the footer.
 */

const COMPANY = "Flat&Strong";
const CONTACT_EMAIL = "flatandstrong@absolvis.com";
const LAST_UPDATED = "April 22, 2026";

type Section = {
  id: string;
  heading: string;
  body: React.ReactNode;
};

const SECTIONS: Section[] = [
  {
    id: "information-we-collect",
    heading: "1. Information We Collect",
    body: (
      <>
        <p>
          We collect information you provide directly to us when you create an
          account, update your profile, or interact with our services. This
          includes your name, email address, date of birth, fitness goals, and
          workout data.
        </p>
        <p>
          We also automatically collect certain information when you use our app,
          including device information, log data, usage patterns, and performance
          metrics.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "2. How We Use Your Information",
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, maintain, and improve our services</li>
          <li>Personalize your workout plans and fitness recommendations</li>
          <li>Send you technical notices and support messages</li>
          <li>Monitor and analyze usage trends to improve user experience</li>
          <li>Detect and prevent fraudulent or unauthorized activity</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-sharing",
    heading: "3. Data Sharing",
    body: (
      <>
        <p>
          We do not sell, trade, or rent your personal information to third
          parties. We may share your information with trusted service providers
          who assist us in operating our app, provided those parties agree to keep
          your information confidential.
        </p>
        <p>
          We may disclose your information if required by law or in good faith
          belief that such disclosure is necessary to comply with legal
          obligations.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    heading: "4. Data Security",
    body: (
      <p>
        We implement industry-standard security measures to protect your personal
        information. Your data is encrypted in transit using TLS and at rest using
        AES-256 encryption. However, no method of transmission over the Internet is
        100% secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: "data-retention",
    heading: "5. Data Retention",
    body: (
      <p>
        We retain your personal information for as long as your account is active
        or as needed to provide you services. You may request deletion of your
        account and associated data at any time by contacting us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    ),
  },
  {
    id: "your-rights",
    heading: "6. Your Rights",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Opt out of marketing communications</li>
          <li>Lodge a complaint with a supervisory authority</li>
        </ul>
        <p>
          To exercise any of these rights, please contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "7. Cookies & Tracking",
    body: (
      <p>
        Our app may use local storage and similar technologies to enhance your
        experience, remember your preferences, and analyze app performance. You can
        control these settings through your device preferences.
      </p>
    ),
  },
  {
    id: "children",
    heading: "8. Children's Privacy",
    body: (
      <p>
        Our services are not directed to individuals under the age of 13. We do not
        knowingly collect personal information from children. If we become aware
        that a child has provided us with personal information, we will take steps
        to delete such information.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "9. Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. We will notify you of
        any changes by updating the date at the top of this page and, where
        appropriate, sending you a notification. Your continued use of our services
        after changes are made constitutes your acceptance of the updated policy.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "10. Contact Us",
    body: (
      <>
        <p>
          If you have any questions about this Privacy Policy or our data
          practices, please contact us at:
        </p>
        <p>
          {COMPANY}
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-neutral-500">
          Last updated: {LAST_UPDATED}
        </p>
        <p className="mt-6 leading-relaxed text-neutral-700">
          At {COMPANY}, we respect your privacy and are committed to protecting
          your personal data. This policy explains how we collect, use, and
          safeguard your information when you use our application.
        </p>

        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 leading-relaxed text-neutral-700 [&_a]:font-medium [&_a]:text-fs-yellow-deep [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-fs-black [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_strong]:font-semibold [&_strong]:text-fs-black">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
