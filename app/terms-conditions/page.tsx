import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/landing/brand-logo";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Terms & Conditions — Flat&Strong",
  description:
    "The terms governing your access to and use of the Flat&Strong application and services.",
};

/**
 * Public terms & conditions. Content is kept identical to the Flat&Strong mobile
 * app's in-app Terms & Conditions so the legal copy matches across platforms.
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
    id: "acceptance",
    heading: "1. Acceptance of Terms",
    body: (
      <>
        <p>
          By downloading, installing, or using the {COMPANY} application, you agree
          to be bound by these Terms and Conditions. If you do not agree to these
          terms, please do not use our application.
        </p>
        <p>
          We reserve the right to update these terms at any time. Continued use of
          the app after changes constitutes acceptance of the revised terms.
        </p>
      </>
    ),
  },
  {
    id: "use-of-service",
    heading: "2. Use of the Service",
    body: (
      <>
        <p>
          {COMPANY} grants you a limited, non-exclusive, non-transferable license to
          use our application for personal, non-commercial purposes. You agree not
          to:
        </p>
        <ul>
          <li>Use the service for any unlawful purpose</li>
          <li>Attempt to gain unauthorized access to any part of the service</li>
          <li>Reverse engineer, decompile, or disassemble any part of the app</li>
          <li>Transmit harmful, offensive, or disruptive content</li>
          <li>Impersonate any person or entity</li>
        </ul>
      </>
    ),
  },
  {
    id: "account-registration",
    heading: "3. Account Registration",
    body: (
      <>
        <p>
          To access certain features, you must create an account. You are
          responsible for maintaining the confidentiality of your account
          credentials and for all activities that occur under your account.
        </p>
        <p>
          You agree to provide accurate, current, and complete information during
          registration and to update it to keep it accurate. We reserve the right to
          suspend or terminate accounts that violate these terms.
        </p>
      </>
    ),
  },
  {
    id: "health-disclaimer",
    heading: "4. Health & Fitness Disclaimer",
    body: (
      <>
        <p>
          The content provided in {COMPANY} is for informational and educational
          purposes only and is not intended as medical advice. Always consult a
          qualified healthcare professional before starting any new exercise
          program, especially if you have a pre-existing medical condition.
        </p>
        <p>
          {COMPANY} is not responsible for any injury, illness, or health
          complication that may arise from use of our workout plans or fitness
          recommendations.
        </p>
      </>
    ),
  },
  {
    id: "subscription-payments",
    heading: "5. Subscription & Payments",
    body: (
      <>
        <p>
          Some features of {COMPANY} may require a paid subscription. By subscribing,
          you agree to pay the applicable fees. Subscriptions automatically renew
          unless cancelled at least 24 hours before the end of the current billing
          period.
        </p>
        <p>
          All payments are processed securely. We do not store your payment card
          details. Refunds are subject to our refund policy available on our website.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    heading: "6. Intellectual Property",
    body: (
      <>
        <p>
          All content within the {COMPANY} application, including but not limited to
          text, graphics, logos, icons, images, audio clips, and software, is the
          property of {COMPANY} and is protected by applicable intellectual property
          laws.
        </p>
        <p>
          You may not reproduce, distribute, modify, or create derivative works
          without our express written permission.
        </p>
      </>
    ),
  },
  {
    id: "user-content",
    heading: "7. User-Generated Content",
    body: (
      <>
        <p>
          If you submit any content to our platform (such as workout logs, progress
          photos, or comments), you grant {COMPANY} a worldwide, royalty-free license
          to use, reproduce, and display that content in connection with our
          services.
        </p>
        <p>
          You are solely responsible for any content you submit and warrant that it
          does not violate any third-party rights.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    heading: "8. Limitation of Liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by law, {COMPANY} shall not be liable for
          any indirect, incidental, special, consequential, or punitive damages
          arising from your use of the service.
        </p>
        <p>
          Our total liability for any claims related to these terms shall not exceed
          the amount you paid us in the twelve months preceding the claim.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    heading: "9. Termination",
    body: (
      <>
        <p>
          We reserve the right to suspend or terminate your access to the service at
          any time, with or without cause, and with or without notice. Upon
          termination, your right to use the service will immediately cease.
        </p>
        <p>
          You may terminate your account at any time by contacting us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    heading: "10. Governing Law",
    body: (
      <p>
        These Terms and Conditions shall be governed by and construed in accordance
        with applicable laws, without regard to conflict of law principles. Any
        disputes arising under these terms shall be resolved through binding
        arbitration.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "11. Contact Us",
    body: (
      <>
        <p>
          If you have any questions about these Terms and Conditions, please contact
          us at:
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

export default function TermsConditionsPage() {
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
          Terms & Conditions
        </h1>
        <p className="mt-3 text-sm text-neutral-500">
          Last updated: {LAST_UPDATED}
        </p>
        <p className="mt-6 leading-relaxed text-neutral-700">
          Please read these Terms and Conditions carefully before using the{" "}
          {COMPANY} application. These terms govern your access to and use of our
          services.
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
