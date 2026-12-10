/**
 * The lantern switch icon. Lit (page is bright): a light bulb glowing amber.
 * Unlit (page is in kerosene-lamp dusk): a kerosene lamp with its small flame.
 */
export function BulbIcon({ lit = false, className = "" }: { lit?: boolean; className?: string }) {
  if (!lit) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
        {/* chimney, with a cap on top */}
        <path
          d="M9.5 2.5h5M10 2.5v2.6C8 6.4 6.8 8 6.8 10c0 1.5.7 2.5 1.7 3h7c1-.5 1.7-1.5 1.7-3 0-2-1.2-3.6-3.2-4.9V2.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* the flame */}
        <path d="M12 6.6c1.5 1.6 1.9 2.9 0 4.6-1.9-1.7-1.5-3 0-4.6z" fill="var(--color-accent)" stroke="var(--color-accent)" strokeWidth="0.6" strokeLinejoin="round" />
        {/* oil reservoir, handle and foot */}
        <rect x="6.5" y="13.2" width="11" height="6" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M17.5 14.6c2.6 0 2.6 3.2 0 3.2M5.5 21.5h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="var(--color-accent)"
        style={{ filter: "drop-shadow(0 0 4px var(--color-accent))" }}
      />
      <path d="M12 .5v1.2M4.2 3.7l.9.9M19.8 3.7l-.9.9M1.5 10.5h1.2M21.3 10.5h1.2" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
