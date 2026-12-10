import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lanterns } from "@/content/site";

export function Lanterns() {
  const { kit } = lanterns;
  return (
    <section id="lanterns" className="container-page defer-render py-[clamp(4.5rem,11vw,8rem)]">
      <div data-reveal><SectionHeading eyebrow={lanterns.eyebrow} title={lanterns.title} lead={lanterns.lead} className="mb-12" /></div>
      <div data-reveal-group className="xs:grid-cols-2 grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-4">
        {lanterns.models.map((m) => (
          <article key={m.name} data-reveal className="hover-lift">
            <div className="bg-surface rounded-card p-4">
              <Img name={m.image} alt={m.alt} sizes="(min-width: 1024px) 260px, (min-width: 480px) 45vw, 90vw" blur={false} className="aspect-[3/4] w-full object-contain" />
            </div>
            <h3 className="font-display mt-[18px] mb-1.5 text-[26px] font-medium tracking-[-0.01em]">
              {m.name}
              {"badge" in m ? <span className="bg-ink text-bg ml-2 rounded-pill px-2.5 py-1 align-middle font-sans text-xs font-semibold tracking-normal">{m.badge}</span> : null}
            </h3>
            <p className="text-muted mb-2.5 text-[15px] leading-normal">{m.text}</p>
            <p className="mb-3 text-base font-medium">
              {lanterns.priceInr} <span className="text-subtle text-sm font-normal">· {lanterns.priceUsd}</span>
            </p>
            <a className="link-cta" href="#contact">Order {m.name}</a>
          </article>
        ))}
      </div>

      <div data-reveal className="mt-[72px] grid gap-x-14 gap-y-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="font-display mb-5 text-[26px] font-medium tracking-[-0.01em]">{lanterns.specsTitle}</h3>
          <dl className="border-line border-b">
            {lanterns.specs.map(([k, v]) => (
              <div key={k} className="border-line flex flex-wrap justify-between gap-x-6 gap-y-1 border-t py-3.5 text-[15px]">
                <dt className="font-medium">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-subtle mt-3.5 text-[13px]">{lanterns.specsNote}</p>
        </div>
        <div>
          <Img name={kit.image} alt={kit.alt} sizes="(min-width: 1024px) 460px, calc(100vw - 40px)" className="aspect-[4/3] w-full rounded-card object-cover" />
          <h3 className="font-display mt-[18px] mb-2 text-[22px] font-medium">{kit.title}</h3>
          <p className="text-muted mb-3.5 text-[15px] leading-relaxed">{kit.text}</p>
          <a className="link-cta" href="#contact">{kit.cta}</a>
        </div>
      </div>
    </section>
  );
}
