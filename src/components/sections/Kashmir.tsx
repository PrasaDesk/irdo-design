import { Img } from "@/components/ui/Img";
import { kashmir } from "@/content/site";

export function Kashmir() {
  return (
    <section id="kashmir" className="container-page defer-render pb-[clamp(4.5rem,11vw,8rem)]">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
        <figure data-reveal="left" className="hover-lift">
          <Img name={kashmir.image} alt={kashmir.imageAlt} sizes="(min-width: 1024px) 600px, calc(100vw - 40px)" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
          <figcaption className="text-subtle mt-3 text-[13px] leading-normal">{kashmir.caption}</figcaption>
        </figure>
        <div data-reveal="right">
          <p className="eyebrow">{kashmir.eyebrow}</p>
          <h2 className="h-display mt-5 mb-4 text-[clamp(2rem,5vw,3rem)] leading-[1.08] tracking-[-0.02em]">{kashmir.title}</h2>
          <p className="text-ink-soft mb-4 text-lg leading-[1.65]">{kashmir.paragraphs[0]}</p>
          <p className="text-muted mb-6 text-base leading-[1.65]">{kashmir.paragraphs[1]}</p>
          <dl className="mb-6 flex flex-wrap gap-x-10 gap-y-6">
            {kashmir.stats.map((s) => (
              <div key={s.label}>
                <dd className="h-display text-[40px] tracking-[-0.02em]">{s.value}</dd>
                <dt className="text-muted text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="text-muted mb-7 text-[15px] leading-[1.7]">{kashmir.villages}</p>
          <div className="flex flex-wrap gap-x-7 gap-y-4">
            {kashmir.links.map((l) => (
              <a key={l.label} className="link-cta" href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
