import type { Metadata } from "next";
import { WithPlaceholders } from "@/components/ui";
import { showPlaceholders, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What the Krio website collects through its contact form, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted">Legal</p>
      <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Privacy policy</h1>
      {showPlaceholders && (
        <p className="mt-4 text-sm text-muted">
        Last updated: <WithPlaceholders text="[DATE]" />
      </p>
      )}

      <div className="mt-12 space-y-10 text-[17px] leading-relaxed">
        <section>
          <h2 className="text-2xl font-semibold">Who we are</h2>
          <p className="mt-3 text-muted">
            This website is run by <WithPlaceholders text={site.legalEntity} fallback="Krio" /> (&ldquo;Krio&rdquo;, &ldquo;we&rdquo;). This page
            explains what we collect through this site and what we do with it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">What we collect</h2>
          <p className="mt-3 text-muted">When you send the contact form, we receive:</p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-muted">
            <li>your name and email address</li>
            <li>your company name, if you give it</li>
            <li>your message and the budget range you pick, if any</li>
          </ul>
          <p className="mt-3 text-muted">
            We do not use advertising cookies or tracking pixels. Our hosting provider keeps short-term technical logs
            (such as IP address and browser type) to run the site and protect it from abuse.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">How we use it</h2>
          <p className="mt-3 text-muted">
            We use your details only to reply to you and to discuss your project. We do not sell your information or
            share it for marketing. Form messages are delivered to us by email through our email provider, Resend.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">How long we keep it</h2>
          <p className="mt-3 text-muted">
            We keep your messages for as long as we are talking with you about a project, and delete them when they are
            no longer needed, or sooner if you ask.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Ask us to delete your data</h2>
          <p className="mt-3 text-muted">
            Email <WithPlaceholders text={site.contact.email} fallback="us through the contact page" /> and ask us to delete what you sent. We will confirm once
            it is done.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Changes</h2>
          <p className="mt-3 text-muted">If we change this policy, we will update this page.</p>
        </section>
      </div>
    </article>
  );
}
