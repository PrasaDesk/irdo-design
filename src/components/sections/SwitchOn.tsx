"use client";

import { BulbIcon } from "@/components/ui/BulbIcon";
import { useLantern } from "@/components/ui/LanternMode";
import { switchOn } from "@/content/site";

const HOUSES = [330, 465, 600, 735, 870];
const STARS: [number, number, number, number][] = [
  [120, 60, 2, 0],
  [300, 110, 1.5, 1],
  [460, 50, 2, 2],
  [690, 90, 1.5, 0.5],
  [860, 45, 2, 1.5],
  [1090, 100, 1.5, 2.5],
];

const FLIES: [number, number, number][] = [[8, 70, 0], [22, 30, 2], [48, 82, 4], [66, 24, 1], [84, 62, 3], [93, 20, 5]];

export function SwitchOn() {
  const { lit, toggle } = useLantern();

  return (
    <section aria-labelledby="switch-title" className="container-page" data-reveal="zoom">
      <div className="bg-night bg-fireflies rounded-[28px] px-4 py-7 sm:px-12 sm:py-16">
        {FLIES.map(([l, t, d]) => <i key={l} style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} aria-hidden="true" />)}
        <div className="mx-auto mb-8 max-w-[620px] text-center">
          <h2 id="switch-title" className="h-display text-inverse-ink mb-3.5 text-[clamp(1.875rem,5vw,2.75rem)] leading-[1.1] tracking-[-0.02em]">
            {switchOn.title}
          </h2>
          <p className="text-night-ink text-[17px] leading-relaxed" aria-live="polite">
            {lit ? switchOn.onCaption : switchOn.offCaption}
          </p>
        </div>

        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          className="village block h-[clamp(200px,32vw,400px)] w-full rounded-2xl"
          data-lit={lit}
          role="img"
          aria-label="Illustration of a village that lights up when the lanterns are switched on"
        >
          <rect className="v-sky" width="1200" height="420" />
          <g fill="#fff" fillOpacity="0.7">
            {STARS.map(([cx, cy, r, d]) => (
              <circle key={cx} className="animate-twinkle" style={{ animationDelay: `${d}s` }} cx={cx} cy={cy} r={r} />
            ))}
          </g>
          <circle cx="1040" cy="80" r="26" fill="#c9d0e2" fillOpacity="0.8" />
          <g className="v-glow">
            {HOUSES.map((x) => <circle key={x} cx={x} cy="312" r="100" />)}
          </g>
          <path d="M0 340 Q300 310 600 335 T1200 325 V420 H0z" fill="#070b14" />
          <g fill="#1f2b4a">{HOUSES.map((x) => <rect key={x} x={x - 45} y="285" width="90" height="55" />)}</g>
          <g fill="#2b3a63">{HOUSES.map((x) => <polygon key={x} points={`${x - 56},285 ${x},235 ${x + 56},285`} />)}</g>
          <g className="v-window">{HOUSES.map((x) => <rect key={x} x={x - 10} y="300" width="20" height="22" />)}</g>
        </svg>

        <div className="mt-7 text-center">
          <button type="button" aria-pressed={lit} onClick={(e) => toggle(e.currentTarget)} className="btn btn-accent relative z-[60] min-h-[52px] px-8 text-base">
            <BulbIcon lit={lit} className="mr-2 -ml-1 size-6" />
            {lit ? switchOn.onLabel : switchOn.offLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
