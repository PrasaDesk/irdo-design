"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { KeroseneLamp } from "@/components/ui/KeroseneLamp";

type Ctx = { lit: boolean; toggle: (origin?: HTMLElement | null) => void };
const LanternCtx = createContext<Ctx>({ lit: false, toggle: () => {} });
export const useLantern = () => useContext(LanternCtx);

/**
 * Site-wide lantern switch. The site opens in kerosene-lamp dusk. Off: a dark veil covers the page with a pool of
 * lantern light that glides after the pointer (finger on touch). On: the light
 * expands outward from the pressed button until the whole page is lit again.
 */
export function LanternMode({ children }: { children: React.ReactNode }) {
  const [lit, setLit] = useState(false);
  const veil = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  const place = (x: number, y: number) => {
    veil.current?.style.setProperty("--lx", `${x}px`);
    veil.current?.style.setProperty("--ly", `${y}px`);
  };

  const toggle = useCallback((origin?: HTMLElement | null) => {
    if (origin) {
      const r = origin.getBoundingClientRect();
      target.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      pos.current = { ...target.current };
      place(pos.current.x, pos.current.y);
    }
    setLit((v) => !v);
  }, []);

  // While dark, the light eases toward the pointer.
  useEffect(() => {
    if (lit) return;
    if (target.current.x === 0 && target.current.y === 0) {
      target.current = { x: innerWidth / 2, y: innerHeight * 0.4 };
      pos.current = { ...target.current };
    }
    let raf = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => (target.current = { x: e.clientX, y: e.clientY });
    const tick = () => {
      const k = reduce ? 1 : 0.14;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      place(pos.current.x, pos.current.y);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [lit]);

  return (
    <LanternCtx value={{ lit, toggle }}>
      {children}
      <div ref={veil} className="night-veil" data-state={lit ? "on" : "off"} aria-hidden="true" />
      <KeroseneLamp lit={lit} />
      {lit ? null : <p className="night-hint" aria-hidden="true">Move your light around · tap the lantern to switch on</p>}
    </LanternCtx>
  );
}
