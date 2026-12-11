import { lesson } from "@/content/site";

export function Lesson() {
  return (
    <section id="kurmaghar" className="bg-night text-inverse-ink defer-render">
      <div className="container-page py-[clamp(4.5rem,11vw,7.5rem)]">
        <div data-reveal>
          <p className="text-glow text-sm font-semibold tracking-[0.1em] uppercase">{lesson.eyebrow}</p>
          <h2 className="h-display mt-5 mb-5 max-w-[860px] text-[clamp(1.875rem,4.6vw,2.875rem)] leading-[1.1] tracking-[-0.02em]">{lesson.title}</h2>
          <p className="text-night-ink mb-12 max-w-[720px] text-lg leading-[1.65]">{lesson.lead}</p>
        </div>
        <ol data-reveal-group className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {lesson.steps.map((s) => (
            <li key={s.when} data-reveal className="border-accent border-t-2 pt-5">
              <p className="text-glow text-[13px] font-semibold tracking-[0.06em] uppercase">{s.when}</p>
              <p className="mt-3 text-base leading-relaxed text-white/90">{s.text}</p>
            </li>
          ))}
        </ol>
        <p data-reveal className="text-night-ink mt-12 mb-6 max-w-[720px] text-[17px] leading-relaxed">{lesson.plan}</p>
        <div data-reveal className="flex flex-wrap gap-x-7 gap-y-4">
          {lesson.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="hover:text-glow border-glow border-b pb-0.5 font-medium text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
