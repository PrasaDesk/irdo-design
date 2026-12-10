import { SectionHeading } from "@/components/ui/SectionHeading";
import { getInvolved } from "@/content/site";

export function GetInvolved() {
  return (
    <section id="get-involved" className="bg-surface-alt bg-ambient overflow-hidden defer-render">
      <div className="container-page py-[clamp(4.5rem,11vw,7.5rem)]">
        <div data-reveal><SectionHeading eyebrow={getInvolved.eyebrow} title={getInvolved.title} className="mb-12" /></div>
        <div data-reveal-group className="grid gap-10 md:grid-cols-3">
          {getInvolved.items.map((it) => (
            <article key={it.n} data-reveal className="border-ink border-t pt-6">
              <p className="font-display text-brand mb-5 font-medium">{it.n}</p>
              <h3 className="font-display mb-3 text-[28px] font-medium tracking-[-0.01em]">{it.title}</h3>
              <p className={`text-muted text-base leading-[1.65] ${"extra" in it ? "mb-2" : "mb-6"}`}>{it.text}</p>
              {"extra" in it ? <p lang="hi" className="text-ink-soft mb-6 text-base">{it.extra}</p> : null}
              <a className="link-cta" href={it.href}>{it.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
