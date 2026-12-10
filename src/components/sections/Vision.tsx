import { vision } from "@/content/site";

export function Vision() {
  return (
    <section id="story" className="container-page grid gap-10 pt-[clamp(4.5rem,11vw,8.5rem)] pb-[clamp(3rem,8vw,5rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-[72px]">
      <div data-reveal="left">
        <p className="eyebrow">{vision.eyebrow}</p>
        <h2 className="h-display mt-5 mb-4 text-[clamp(2.125rem,5.4vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">{vision.title}</h2>
        <p lang="mr" className="text-muted text-[22px]">{vision.marathi}</p>
      </div>
      <div data-reveal="right" className="text-ink-soft space-y-5 text-[19px] leading-[1.7]">
        {vision.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}
