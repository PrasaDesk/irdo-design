import { impact } from "@/content/site";

export function Impact() {
  return (
    <section id="impact" aria-label="Our impact" className="container-page">
      <dl data-reveal-group className="border-line grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-10 lg:grid-cols-4">
        {impact.stats.map((s) => (
          <div key={s.label} data-reveal>
            <div className="bg-accent mb-4 h-[3px] w-7" aria-hidden="true" />
            <dd className="h-display text-[clamp(2.125rem,6vw,3.25rem)] tracking-[-0.02em]">{s.value}</dd>
            <dt className="text-muted mt-1.5 text-[15px] leading-snug">{s.label}</dt>
          </div>
        ))}
      </dl>
      <p className="text-subtle mt-7 text-[13px]">{impact.note}</p>
    </section>
  );
}
