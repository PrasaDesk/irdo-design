"use client";

import { useEffect, useId, useRef, useState } from "react";
import { contact, site } from "@/content/site";
import { track } from "@/lib/analytics";

const field = "text-ink bg-bg border-line-strong focus:border-ink focus:ring-accent/40 w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:ring-4";
const label = "text-ink-soft flex flex-col gap-1.5 text-sm font-medium";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    track("contact_submit", { interest: data.interest, via: site.formEndpoint ? "form" : "email" });

    // No form backend configured: hand off to the visitor's email app.
    if (!site.formEndpoint) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${data.interest}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-inverse-bg text-inverse-ink defer-render">
      <div className="container-page grid items-start gap-x-16 gap-y-10 py-[clamp(4rem,10vw,7rem)] lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="h-display mb-5 text-[clamp(2.125rem,5.5vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">{contact.title}</h2>
          <p className="text-inverse-muted mb-9 max-w-[480px] text-lg leading-[1.65]">{contact.lead}</p>
          <ul className="space-y-5 text-base">
            <li className="flex items-center gap-4">
              <Icon d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
              <address className="text-inverse-muted leading-relaxed not-italic">
                {site.address.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </li>
            <li className="flex items-center gap-4">
              <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              <span className="text-inverse-muted">{site.phones.join(" · ")}</span>
            </li>
            <li className="flex items-center gap-4">
              <Icon d="M3 6h18v12H3zM3 7l9 6 9-6" />
              <a className="text-inverse-muted hover:text-accent underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="bg-surface text-ink flex flex-col gap-5 rounded-[20px] p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={label}>
              Your name
              <input name="name" type="text" required autoComplete="name" className={field} />
            </label>
            <label className={label}>
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
          </div>
          <div className={label}>
            <span id="interest-label">I am interested in</span>
            <Select name="interest" labelId="interest-label" options={contact.interests} />
          </div>
          <label className={label}>
            Message
            <textarea name="message" rows={4} required className={`${field} resize-y`} />
          </label>
          <button type="submit" disabled={status === "sending"} className="btn btn-accent h-[54px] text-base disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="text-muted -mt-1 min-h-5 text-sm">
            {status === "sent" ? "Thank you. We will reply soon." : status === "error" ? `Could not send. Please email ${site.email}.` : ""}
          </p>
        </form>
      </div>
    </section>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="bg-accent/15 text-accent grid size-11 shrink-0 place-items-center rounded-full" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

/** Custom listbox so the open list can match the site (a native <select> list cannot be styled). */
function Select({ name, labelId, options }: { name: string; labelId: string; options: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(options[0]);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const choose = (i: number) => {
    setValue(options[i]);
    setActive(i);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (!open) {
        setActive(options.indexOf(value));
        return setOpen(true);
      }
      setActive((a) => (a + step + options.length) % options.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    }
  };

  return (
    <div ref={root} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        onClick={() => {
          setActive(options.indexOf(value));
          setOpen((v) => !v);
        }}
        onKeyDown={onKeyDown}
        className={`${field} flex h-[50px] cursor-pointer items-center justify-between gap-3 text-left font-medium ${open ? "border-ink ring-4 ring-accent/40" : ""}`}
      >
        <span className="truncate">{value}</span>
        <svg className={`text-ink-soft shrink-0 transition-transform ${open ? "rotate-180" : ""}`} width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 7.5 10 12.5 15 7.5" />
        </svg>
      </button>
      {open ? (
        <ul id={listId} role="listbox" aria-labelledby={labelId} className="bg-surface border-line absolute inset-x-0 top-[calc(100%+6px)] z-20 overflow-hidden rounded-xl border p-1.5 shadow-[0_20px_40px_-16px_rgb(20_20_20/0.35)]">
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-[15px] ${i === active ? "bg-surface-alt" : ""} ${o === value ? "font-semibold" : ""}`}
            >
              {o}
              {o === value ? (
                <svg className="text-brand shrink-0" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.5 10.5 8.5 14.5 15.5 6" />
                </svg>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
