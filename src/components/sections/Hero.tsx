import { Img } from "@/components/ui/Img";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="container-page bg-ambient grid items-center gap-12 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-2 lg:gap-14 lg:pb-28">
      <div className="hero-in">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="h-display mt-6 mb-7 text-[clamp(2.5rem,7.2vw,4.5rem)] leading-[1.02] tracking-[-0.03em]">{hero.title}</h1>
        <p className="text-muted mb-3 max-w-[520px] text-[clamp(1.0625rem,2.2vw,1.25rem)] leading-relaxed">{hero.lead}</p>
        <p className="text-subtle mb-9 text-[15px]">{hero.mission}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
          <a href="#lanterns" className="btn btn-dark px-8 py-4 text-base">Buy a lantern</a>
          <a href="#get-involved" className="link-cta">Donate a lantern</a>
        </div>
      </div>
      <figure className="hero-in" style={{ "--rd": "200ms" } as React.CSSProperties}>
        <Img
          name={hero.image}
          alt={hero.imageAlt}
          sizes="(min-width: 1024px) 560px, calc(100vw - 40px)"
          priority
          className="aspect-[5/4] w-full rounded-[20px] object-cover"
        />
        <figcaption className="text-subtle mt-3 text-[13px]">{hero.caption}</figcaption>
      </figure>
    </section>
  );
}
