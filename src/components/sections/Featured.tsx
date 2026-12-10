import { featured } from "@/content/site";

export function Featured() {
  return (
    <section data-reveal className="container-page pt-[clamp(1.5rem,5vw,3.5rem)] pb-[clamp(4.5rem,11vw,8rem)]">
      <div className="border-line border-t pt-[clamp(2.5rem,7vw,4.5rem)]">
        <p className="eyebrow">{featured.eyebrow}</p>
        <blockquote className="font-display mt-6 mb-7 max-w-[900px] text-[clamp(1.625rem,4.4vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.02em]">
          {featured.quote}
        </blockquote>
        <p className="text-muted mb-6 max-w-[600px] text-[17px] leading-[1.65]">{featured.text}</p>
        <a className="link-cta" href={featured.href} rel="noopener">{featured.cta}</a>
      </div>
    </section>
  );
}
