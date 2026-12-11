"use client";

import { useState } from "react";
import { Img } from "@/components/ui/Img";
import { BulbIcon } from "@/components/ui/BulbIcon";
import { useLantern } from "@/components/ui/LanternMode";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="bg-bg/85 sticky top-0 z-40 backdrop-blur-md">
      <div className="container-page flex items-center justify-between gap-6 py-4">
        <a href="#top" className="flex items-center gap-3" onClick={close}>
          <Img name="brand-irdo-seal" alt="IRDO seal" sizes="40px" className="size-10 object-contain" />
          <span className="font-display text-2xl font-bold tracking-tight">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-[clamp(1rem,2vw,1.75rem)] min-[1240px]:flex">
          {nav.slice(0, -1).map((item) => (
            <a key={item.href} href={item.href} className="text-muted hover:text-ink text-[15px] transition-colors">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="text-muted hover:text-ink text-[15px] transition-colors">
            Contact
          </a>
          <LanternButton />
          <a href="#lanterns" className="btn btn-dark">
            Buy a lantern
          </a>
        </nav>

        <div className="flex items-center gap-2 min-[1240px]:hidden">
        <LanternButton />
        <button
          type="button"
          className="border-line-strong inline-flex size-11 items-center justify-center rounded-pill border min-[1240px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-line bg-bg absolute inset-x-0 top-full border-t shadow-[0_18px_30px_rgb(20_20_20/0.08)] min-[1240px]:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col py-2">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={close} className="border-line text-ink border-b py-3.5 text-base last:border-0">
              {item.label}
            </a>
          ))}
          <a href="#lanterns" onClick={close} className="btn btn-dark my-4">
            Buy a lantern
          </a>
        </nav>
      </div>
    </header>
  );
}

function LanternButton() {
  const { lit, toggle } = useLantern();
  return (
    <button
      type="button"
      aria-pressed={lit}
      aria-label={lit ? "Switch the lantern light off" : "Switch the lantern light on"}
      title={lit ? "Lantern light on" : "Lantern light off"}
      onClick={(e) => toggle(e.currentTarget)}
      className="border-line-strong text-ink hover:border-ink inline-flex size-11 items-center justify-center rounded-pill border transition-colors"
    >
      <BulbIcon lit={lit} className="size-6" />
    </button>
  );
}
