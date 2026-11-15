/**
 * Placeholders are copy written as [SQUARE BRACKETS] in `src/content`, for facts that are still missing.
 * They show (highlighted) while developing and are hidden on the live site, unless
 * NEXT_PUBLIC_SHOW_PLACEHOLDERS=1 is set for the deployment.
 */
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";

/** True when the whole value is a single [PLACEHOLDER] (or empty). */
export const isPlaceholder = (value: string | undefined) => !value || /^\[.*\]$/.test(value.trim());

/** True when the text contains any [PLACEHOLDER]. */
export const hasPlaceholder = (value: string | undefined) => !!value && /\[[^\]]+\]/.test(value);

/** Whether to render this text at all: real text always, placeholder text only when placeholders are shown. */
export const shown = (value: string | undefined) => !!value && (showPlaceholders || !hasPlaceholder(value));
