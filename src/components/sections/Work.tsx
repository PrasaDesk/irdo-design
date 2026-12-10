import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { work } from "@/content/site";

export function Work() {
  return (
    <section id="work" className="container-page defer-render pt-[clamp(4.5rem,11vw,8.5rem)] pb-[clamp(3rem,8vw,4.5rem)]">
      <div data-reveal><SectionHeading eyebrow={work.eyebrow} title={work.title} className="mb-12" /></div>
      <div data-reveal-group className="grid gap-x-8 gap-y-10 md:grid-cols-3">
        {work.items.map((item) => (
          <article key={item.title} data-reveal className="hover-lift">
            <Img name={item.image} alt={item.alt} sizes="(min-width: 768px) 368px, calc(100vw - 40px)" className="aspect-[4/3] w-full rounded-card object-cover" />
            <p className="text-brand mt-5 mb-2 text-[13px] font-semibold tracking-[0.06em] uppercase">{item.tag}</p>
            <h3 className="font-display mb-2.5 text-[26px] font-medium tracking-[-0.01em]">{item.title}</h3>
            <p className="text-muted mb-4 text-[15px] leading-relaxed">{item.text}</p>
            <a className="link-cta" href={item.href} rel="noopener">Watch the story</a>
          </article>
        ))}
      </div>
    </section>
  );
}
