/** A light bulb icon. When `lit` the glass fills with lantern light and glows. */
export function BulbIcon({ lit = false, className = "" }: { lit?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={lit ? "var(--color-accent)" : "none"}
        style={{
          transition: "fill 0.5s, filter 0.5s",
          filter: lit ? "drop-shadow(0 0 4px var(--color-accent))" : "none",
        }}
      />
      {lit ? (
        <path d="M12 .5v1.2M4.2 3.7l.9.9M19.8 3.7l-.9.9M1.5 10.5h1.2M21.3 10.5h1.2" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
      ) : null}
    </svg>
  );
}
