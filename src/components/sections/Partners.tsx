import { Img } from "@/components/ui/Img";
import { partners } from "@/content/site";
import { hasImage } from "@/lib/images";

// The "Worked with" marquee is hidden for now. Flip to true to show it again.
const SHOW_WORKED_WITH = false;

type Supporter = (typeof partners.supportedBy)[number];

function SupporterCard({ p }: { p: Supporter }) {
  const logo = ("logo" in p ? p.logo : undefined) ?? `partner-${p.slug}`;
  return (
    <li className="border-line bg-surface flex items-center gap-4 rounded-xl border px-4 py-3">
      {hasImage(logo) ? (
        <Img name={logo} alt="" sizes="56px" blur={false} className="size-14 shrink-0 object-contain" draggable={false} />
      ) : (
        <span className="bg-surface-alt text-brand font-display grid size-14 shrink-0 place-items-center rounded-full text-lg font-bold" aria-hidden="true">{p.mark}</span>
      )}
      <span className="text-ink text-[15px] leading-tight font-medium">{p.name}</span>
    </li>
  );
}

type Partner = (typeof partners.workedWith)[number];

function Tile({ p }: { p: Partner }) {
  const logo = `partner-${p.slug}`;
  return (
    <li className="border-line bg-surface hover:border-accent flex h-[190px] w-[270px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border px-6 text-center shadow-[0_10px_30px_-20px_rgb(20_20_20/0.35)] transition-[border-color,transform] duration-300 hover:-translate-y-1">
      {hasImage(logo) ? (
        <>
          <Img name={logo} alt="" sizes="160px" blur={false} className="max-h-[92px] w-auto max-w-[200px] object-contain" draggable={false} />
          <span className="text-ink text-sm leading-tight font-medium">{p.name}</span>
        </>
      ) : (
        <>
          <span className="bg-surface-alt text-brand font-display grid size-20 place-items-center rounded-full text-2xl font-bold tracking-tight" aria-hidden="true">{p.mark}</span>
          <span className="text-ink text-[15px] leading-tight font-medium">{p.name}</span>
          {"note" in p ? <span className="text-subtle -mt-1 text-xs">{p.note}</span> : null}
        </>
      )}
    </li>
  );
}

export function Partners() {
  return (
    <section data-reveal aria-label="Partners and credentials" className="defer-render pb-[clamp(4.5rem,11vw,8rem)]">
      <div className="container-page">
        <div className="border-line border-t pt-12">
          <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
            <div className="bg-surface-alt rounded-2xl p-7 sm:p-9">
              <h2 className="text-subtle mb-4 text-sm font-semibold tracking-[0.1em] uppercase">Supported by</h2>
              <ul className="grid gap-3">
                {partners.supportedBy.map((p) => <SupporterCard key={p.slug} p={p} />)}
              </ul>
            </div>
            <div className="border-line bg-surface rounded-2xl border p-7 sm:p-9">
              <h2 className="font-display mb-6 text-[clamp(1.625rem,3.4vw,2rem)] leading-tight font-medium tracking-[-0.02em]">{partners.trustTitle}</h2>
              <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {partners.trust.map((t) => {
                  const href = "href" in t ? (t.href as string) : undefined;
                  return (
                    <div key={t.label} className="border-line border-t pt-4">
                      <dt className="text-brand mb-1.5 text-[13px] font-semibold tracking-[0.06em] uppercase">{t.label}</dt>
                      <dd className="text-ink-soft text-[15px] leading-relaxed">
                        {"prefix" in t ? t.prefix : null}
                        {href ? (
                          <a className="link-cta" href={href} {...(href.startsWith("#") ? {} : { target: "_blank", rel: "noopener" })}>
                            {t.value}
                          </a>
                        ) : (
                          t.value
                        )}
                        {"suffix" in t ? t.suffix : null}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
          {SHOW_WORKED_WITH && <h2 className="text-subtle mt-14 mb-5 text-sm font-semibold tracking-[0.1em] uppercase">Worked with</h2>}
        </div>
      </div>

      {/* Logo marquee: scrolls slowly, pauses on hover or focus, and stays still for reduced motion. */}
      {SHOW_WORKED_WITH && (
        <div className="marquee" role="region" aria-label="Organisations we have worked with">
          <ul className="marquee-track">
            {partners.workedWith.map((p) => <Tile key={p.slug} p={p} />)}
          </ul>
          <ul className="marquee-track" aria-hidden="true">
            {partners.workedWith.map((p) => <Tile key={p.slug} p={p} />)}
          </ul>
        </div>
      )}
    </section>
  );
}
