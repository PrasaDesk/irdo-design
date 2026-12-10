import { Img } from "@/components/ui/Img";
import { founder } from "@/content/site";

export function Founder() {
  return (
    <section data-reveal className="container-page grid items-center gap-10 pb-[clamp(4.5rem,11vw,8rem)] lg:grid-cols-2 lg:gap-14">
      <Img name={founder.image} alt={founder.imageAlt} sizes="(min-width: 1024px) 570px, calc(100vw - 40px)" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      <div>
        <p className="eyebrow">{founder.eyebrow}</p>
        <h2 className="h-display mt-[18px] mb-5 text-[clamp(1.75rem,4.4vw,2.5rem)] leading-[1.1] tracking-[-0.02em]">{founder.title}</h2>
        <div className="text-ink-soft space-y-4 text-lg leading-[1.7]">
          {founder.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
