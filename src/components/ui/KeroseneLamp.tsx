/**
 * A flickering kerosene lamp pinned to the bottom-right while the page is in
 * dusk. When the lanterns are switched on the flame snuffs out and the lamp
 * fades away: the old light is replaced by the new one.
 */
export function KeroseneLamp({ lit }: { lit: boolean }) {
  return (
    <div className="lamp" data-state={lit ? "on" : "off"} aria-hidden="true">
      <svg viewBox="0 0 64 96" fill="none" className="block w-full" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="lamp-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffc15a" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#f6a81c" stopOpacity="0.18" />
            <stop offset="1" stopColor="#f6a81c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lamp-brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a5a14" />
            <stop offset="0.5" stopColor="#d9a441" />
            <stop offset="1" stopColor="#7a4d0f" />
          </linearGradient>
        </defs>

        <circle className="lamp-halo" cx="32" cy="38" r="62" fill="url(#lamp-halo)" />

        {/* glass chimney */}
        <path d="M24 12h16M25.5 12v6C19 22 16 27 16 34c0 5 2.5 8 5.5 10h21c3-2 5.5-5 5.5-10 0-7-3-12-9.5-16v-6" stroke="#ffe3a8" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#ffd57a" fillOpacity="0.1" />

        {/* flame: outer group snuffs out, inner group flickers */}
        <g className="lamp-snuff">
          <g className="lamp-flame">
            <path d="M32 22c5 5.5 6.5 10.5 0 18-6.5-7.5-5-12.5 0-18z" fill="#ffb02e" />
            <path d="M32 29c2.4 3 3 5.6 0 9-3-3.4-2.4-6 0-9z" fill="#fff3c4" />
          </g>
        </g>

        {/* wick holder, oil reservoir, handle, foot */}
        <rect x="26" y="40" width="12" height="5" rx="1.5" fill="url(#lamp-brass)" />
        <path d="M13 52c0-5 4-8 9-8h20c5 0 9 3 9 8v14c0 4-3 7-7 7H20c-4 0-7-3-7-7z" fill="url(#lamp-brass)" />
        <path d="M51 52c9 0 9 14 0 14" stroke="#b9852f" strokeWidth="3" strokeLinecap="round" />
        <rect x="18" y="73" width="28" height="5" rx="2.5" fill="#6e450c" />
        <path d="M19 56h26" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
