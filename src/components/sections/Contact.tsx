"use client";

import { useState } from "react";
import { contact, site } from "@/content/site";

const field = "text-inverse-ink w-full border-0 border-b border-subtle bg-transparent py-3 text-[17px] outline-none focus:border-accent";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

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
      <div className="container-page grid gap-x-[72px] gap-y-12 py-[clamp(4rem,10vw,7rem)] lg:grid-cols-2">
        <div>
          <h2 className="h-display mb-6 text-[clamp(2.125rem,5.5vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">{contact.title}</h2>
          <p className="text-inverse-muted mb-8 text-lg leading-[1.65]">{contact.lead}</p>
          <address className="text-inverse-muted text-base leading-[1.9] not-italic">
            {site.address.map((l) => <span key={l} className="block">{l}</span>)}
            <span className="block">{site.phones.join(" · ")}</span>
            <a className="hover:text-accent underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <label className="text-inverse-muted flex flex-col gap-1 text-[13px]">
            Your name
            <input name="name" type="text" required autoComplete="name" className={field} />
          </label>
          <label className="text-inverse-muted flex flex-col gap-1 text-[13px]">
            Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="text-inverse-muted flex flex-col gap-1 text-[13px]">
            I am interested in
            <select name="interest" className={`${field} bg-inverse-bg`}>
              {contact.interests.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <label className="text-inverse-muted flex flex-col gap-1 text-[13px]">
            Message
            <textarea name="message" rows={3} required className={`${field} resize-y`} />
          </label>
          <button type="submit" disabled={status === "sending"} className="btn btn-accent mt-2 h-[54px] text-base disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="text-inverse-muted min-h-5 text-sm">
            {status === "sent" ? "Thank you. We will reply soon." : status === "error" ? `Could not send. Please email ${site.email}.` : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
