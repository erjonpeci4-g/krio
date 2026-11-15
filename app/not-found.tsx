import Link from "next/link";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[1376px] flex-col items-start px-4 py-28 sm:px-6 lg:px-12 sm:py-40">
      <p className="font-display text-sm font-medium text-accent-ink">404</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">This page doesn&rsquo;t exist.</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <Link href="/" className={`${buttonStyles.primary} mt-10`}>
        Back to the home page
      </Link>
    </section>
  );
}
