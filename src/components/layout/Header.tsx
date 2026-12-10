"use client";

import { useState } from "react";
import { Img } from "@/components/ui/Img";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="bg-bg/90 sticky top-0 z-40 backdrop-blur">
      <div className="container-page flex items-center justify-between gap-6 py-4">
        <a href="#top" className="flex items-center gap-3" onClick={close}>
          <Img name="brand-irdo-seal" alt="IRDO seal" sizes="40px" className="size-10 object-contain" />
          <span className="font-display text-2xl font-bold tracking-tight">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.slice(0, -1).map((item) => (
            <a key={item.href} href={item.href} className="text-muted hover:text-ink text-[15px] transition-colors">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="text-muted hover:text-ink text-[15px] transition-colors">
            Contact
          </a>
          <a href="#lanterns" className="btn btn-dark">
            Buy a lantern
          </a>
        </nav>

        <button
          type="button"
          className="border-line-strong inline-flex size-11 items-center justify-center rounded-pill border lg:hidden"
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

      <div id="mobile-menu" hidden={!open} className="border-line border-t lg:hidden">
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
