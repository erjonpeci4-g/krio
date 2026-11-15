type LogoProps = {
  size?: number;
  /** Text color. Defaults to near-black for the light site. */
  onDark?: boolean;
  className?: string;
};

/** Lowercase "kri" wordmark with the "o" drawn as an accent ring. */
export function Logo({ size = 28, onDark = false, className }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Krio"
      className={className}
      style={{
        fontFamily: "var(--font-space-grotesk), sans-serif",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "-0.03em",
        color: onDark ? "#F2F3F5" : "#0B0D10",
        whiteSpace: "nowrap",
        display: "inline-flex",
        alignItems: "baseline",
      }}
    >
      kri
      <span
        aria-hidden="true"
        style={{
          display: "inline-block",
          boxSizing: "border-box",
          width: "0.53em",
          height: "0.53em",
          marginLeft: "0.06em",
          border: "0.13em solid #2F6BFF",
          borderRadius: "50%",
        }}
      />
    </span>
  );
}
