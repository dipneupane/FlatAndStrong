import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/landing/brand-logo";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Flat & Strong",
  description:
    "How Flat & Strong collects, uses, shares and protects your personal and fitness data across our mobile app and website.",
};

/**
 * Public privacy policy. Required for Google Play / App Store listings and
 * linked from the landing footer. Plain-content legal page — no auth, no data.
 *
 * NOTE: Confirm the placeholders before publishing — company legal name,
 * contact email and postal address (searchable via `CONFIRM:` comments below).
 */

// CONFIRM: legal entity + contact details used throughout the document.
const COMPANY = "Flat & Strong";
const LEGAL_ENTITY = "Absolvis"; // CONFIRM: registered company name, if different
const CONTACT_EMAIL = "flatandstrong@absolvis.com"; // CONFIRM: a monitored inbox
const LAST_UPDATED = "August 4, 2026";

type Section = {
  id: string;
  heading: string;
  body: React.ReactNode;
};

const SECTIONS: Section[] = [
  {
    id: "who-we-are",
    heading: "1. Who we are",
    body: (
      <>
        <p>
          {COMPANY} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;),
          operated by {LEGAL_ENTITY}, provides a personalized fitness and workout
          planning service through our mobile application and website at{" "}
          <a href="https://flatandstrong.com">flatandstrong.com</a> (together, the
          &ldquo;Service&rdquo;).
        </p>
        <p>
          This Privacy Policy explains what information we collect, how we use it,
          who we share it with, and the choices and rights you have. It applies to
          both our Android and iOS apps and our website.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    heading: "2. Information we collect",
    body: (
      <>
        <p>We collect the following categories of information:</p>
        <h3>Account information</h3>
        <p>
          When you create an account or sign in with Google, we receive your name,
          email address and profile photo from your Google account. If you register
          with an email and password, we store your email and a securely hashed
          password.
        </p>
        <h3>Fitness &amp; profile data</h3>
        <p>
          To build your personalized plan, you may provide details such as your age,
          gender, height, weight, fitness goals, training experience, availability
          and schedule preferences. As you use the Service we also record your
          workout activity, completed sessions, progress and related fitness
          history.
        </p>
        <h3>Photos you choose to upload</h3>
        <p>
          If you set a profile picture or otherwise upload an image, we access the
          specific photo you select from your device. We do not access your photo
          library beyond the image you choose.
        </p>
        <h3>Device &amp; usage information</h3>
        <p>
          We automatically collect technical data such as device model, operating
          system version, app version, language settings, general (non-precise)
          location inferred from your IP address, and diagnostic information used to
          keep the Service reliable and secure.
        </p>
        <h3>Authentication data</h3>
        <p>
          We store authentication tokens securely on your device (using the
          platform&rsquo;s encrypted secure storage) to keep you signed in. We do not
          store your Google password.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "3. How we use your information",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Create and manage your account and authenticate you;</li>
          <li>
            Generate and adapt your personalized workout plans and fitness
            recommendations;
          </li>
          <li>Track your progress and display your training history;</li>
          <li>
            Send you service-related communications and reminders about your
            sessions;
          </li>
          <li>
            Operate, maintain, secure, debug and improve the Service and prevent
            fraud or abuse;
          </li>
          <li>Comply with legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "legal-bases",
    heading: "4. Legal bases for processing",
    body: (
      <p>
        Where the EU/UK General Data Protection Regulation (GDPR) applies, we
        process your data on the basis of: performance of our contract with you (to
        provide the Service); your consent (which you may withdraw at any time);
        our legitimate interests (to secure and improve the Service); and compliance
        with legal obligations.
      </p>
    ),
  },
  {
    id: "sharing",
    heading: "5. How we share information",
    body: (
      <>
        <p>
          We do not sell your personal information. We share it only with:
        </p>
        <ul>
          <li>
            <strong>Service providers</strong> who process data on our behalf under
            contract — for example cloud hosting, authentication and infrastructure
            providers — solely to operate the Service;
          </li>
          <li>
            <strong>Google</strong>, when you choose to sign in with Google, in
            accordance with Google&rsquo;s own privacy policy;
          </li>
          <li>
            <strong>Legal &amp; safety</strong> recipients, where disclosure is
            required by law, regulation, legal process, or to protect the rights,
            safety and security of our users and the Service;
          </li>
          <li>
            <strong>Business transfers</strong>, in connection with a merger,
            acquisition or sale of assets, subject to this Policy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    heading: "6. Data retention",
    body: (
      <p>
        We retain your personal and fitness data for as long as your account is
        active or as needed to provide the Service. When you delete your account, we
        delete or anonymize your personal data within a reasonable period, except
        where we must retain certain information to comply with legal obligations,
        resolve disputes or enforce our agreements.
      </p>
    ),
  },
  {
    id: "security",
    heading: "7. How we protect your data",
    body: (
      <p>
        We use technical and organizational measures to protect your information,
        including encryption of data in transit, encrypted on-device storage of
        authentication tokens, and access controls. No method of transmission or
        storage is completely secure, so we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: "your-rights",
    heading: "8. Your rights and choices",
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to access, correct,
          update, export or delete your personal data, to object to or restrict
          certain processing, and to withdraw consent. You can exercise these rights
          from within the app or by contacting us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: "delete-account",
    heading: "9. Deleting your account and data",
    body: (
      <>
        <p>
          You can request deletion of your account and associated personal data at
          any time:
        </p>
        <ul>
          <li>
            In the app, open your profile settings and choose to delete your
            account; or
          </li>
          <li>
            Email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address
            associated with your account.
          </li>
        </ul>
        <p>
          Upon a verified request we will delete your account and personal and
          fitness data, subject to the limited legal retention exceptions described
          in Section 6.
        </p>
      </>
    ),
  },
  {
    id: "children",
    heading: "10. Children's privacy",
    body: (
      <p>
        The Service is not directed to children under the age of 13 (or the minimum
        age required in your country), and we do not knowingly collect personal
        information from them. If you believe a child has provided us with personal
        data, please contact us and we will take steps to delete it.
      </p>
    ),
  },
  {
    id: "third-parties",
    heading: "11. Third-party services",
    body: (
      <>
        <p>
          The Service relies on the following third parties, each governed by its own
          privacy policy:
        </p>
        <ul>
          <li>
            <strong>Google Sign-In</strong> — authentication (
            <a href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>
            ).
          </li>
          <li>
            <strong>Cloud hosting &amp; infrastructure</strong> — storage and
            delivery of the Service.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "international",
    heading: "12. International data transfers",
    body: (
      <p>
        Your information may be processed and stored in countries other than your
        own, where data protection laws may differ. Where required, we put in place
        appropriate safeguards for such transfers.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "13. Changes to this policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. When we make material
        changes, we will update the &ldquo;Last updated&rdquo; date above and, where
        appropriate, notify you within the Service. Your continued use of the Service
        after changes take effect constitutes acceptance of the updated Policy.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "14. Contact us",
    body: (
      <p>
        If you have questions or requests regarding this Privacy Policy or your data,
        contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-dvh bg-neutral-50 text-fs-black">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" aria-label="Flat & Strong home">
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

        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 leading-relaxed text-neutral-700 [&_a]:font-medium [&_a]:text-fs-yellow-deep [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-fs-black [&_h3]:mt-6 [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-fs-black [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_strong]:font-semibold [&_strong]:text-fs-black">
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
