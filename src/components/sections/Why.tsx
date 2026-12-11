import { SectionHeading } from "@/components/ui/SectionHeading";
import { why } from "@/content/site";

export function Why() {
  return (
    <section id="why" className="bg-surface-alt defer-render">
      <div className="container-page py-[clamp(4.5rem,11vw,7.5rem)]">
        <div data-reveal><SectionHeading eyebrow={why.eyebrow} title={why.title} lead={why.lead} className="mb-10" /></div>
        <ul data-reveal-group className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))]">
          {why.items.map((it, i) => (
            <li key={it.title} data-reveal className="hover-lift border-line bg-surface hover:border-accent rounded-2xl border p-7 transition-colors">
              <p className="font-display text-brand font-medium">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display mt-3.5 mb-2.5 text-[23px] font-medium">{it.title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
