import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lanterns } from "@/content/site";

export function Lanterns() {
  const { kit } = lanterns;
  return (
    <section id="lanterns" className="container-page defer-render py-[clamp(4.5rem,11vw,8rem)]">
      <div data-reveal><SectionHeading eyebrow={lanterns.eyebrow} title={lanterns.title} lead={lanterns.lead} className="mb-12" /></div>

      {/* Equal-height cards: image panel, text, then price + order pinned to the bottom so every row lines up. */}
      <div data-reveal-group className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {lanterns.models.map((m) => {
          const featured = "badge" in m;
          return (
            <article
              key={m.name}
              data-reveal
              className={`hover-lift bg-surface flex flex-col overflow-hidden rounded-2xl border transition-colors ${featured ? "border-accent shadow-[0_18px_40px_-24px_rgb(246_168_28/0.6)]" : "border-line hover:border-line-strong"}`}
            >
              <div className="bg-surface-alt relative grid aspect-[4/5] place-items-center p-6">
                {featured ? (
                  <span className="bg-ink text-bg absolute top-4 left-4 rounded-pill px-3 py-1 text-xs font-semibold tracking-wide">{m.badge}</span>
                ) : null}
                <Img
                  name={m.image}
                  alt={m.alt}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                  blur={false}
                  className="max-h-full w-auto max-w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-[26px] leading-tight font-medium tracking-[-0.01em]">{m.name}</h3>
                <p className="text-muted mt-2 flex-1 text-[15px] leading-relaxed">{m.text}</p>
                <div className="border-line mt-5 flex items-center justify-between gap-3 border-t pt-4">
                  <p className="text-[15px] leading-snug font-medium">
                    {lanterns.priceInr}
                    <span className="text-subtle block text-[13px] font-normal">{lanterns.priceUsd}</span>
                  </p>
                  <a className={`btn min-h-10 px-5 py-2 text-sm whitespace-nowrap ${featured ? "btn-accent" : "btn-outline"}`} href="#contact">
                    Order<span className="sr-only"> {m.name}</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Specs and assembly kit: two equal-height panels that share one baseline. */}
      <div data-reveal className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="border-line bg-surface rounded-2xl border p-7 sm:p-8">
          <h3 className="font-display mb-5 text-[26px] font-medium tracking-[-0.01em]">{lanterns.specsTitle}</h3>
          <dl>
            {lanterns.specs.map(([k, v]) => (
              <div key={k} className="border-line grid gap-x-6 gap-y-1 border-t py-3.5 text-[15px] sm:grid-cols-[170px_1fr]">
                <dt className="font-medium">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-subtle border-line border-t pt-3.5 text-[13px]">{lanterns.specsNote}</p>
        </div>
        <div className="border-line bg-surface flex flex-col overflow-hidden rounded-2xl border">
          <Img name={kit.image} alt={kit.alt} sizes="(min-width: 1024px) 460px, calc(100vw - 40px)" className="aspect-[4/3] w-full object-cover" />
          <div className="flex flex-1 flex-col p-7 sm:p-8">
            <h3 className="font-display mb-2 text-[24px] font-medium">{kit.title}</h3>
            <p className="text-muted mb-5 flex-1 text-[15px] leading-relaxed">{kit.text}</p>
            <a className="btn btn-outline self-start" href="#contact">{kit.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
