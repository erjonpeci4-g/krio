const base = "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors whitespace-nowrap";

/** Class names for the site's buttons, so every button looks the same. */
export const buttonStyles = {
  primary: `${base} bg-accent px-5 py-3 text-[15px] text-white hover:bg-accent-ink`,
  primarySmall: `${base} bg-accent px-4 py-2 text-sm text-white hover:bg-accent-ink`,
  secondary: `${base} border border-line-strong bg-white px-5 py-3 text-[15px] text-ink hover:border-ink`,
};
