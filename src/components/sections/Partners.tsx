import { partners } from "@/content/site";

const split = (s: string) => s.split(" · ");

function Chips({ items, strong = false }: { items: string[]; strong?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((p) => (
        <li
          key={p}
          className={`rounded-pill border px-3.5 py-1.5 text-[15px] leading-snug ${strong ? "border-ink bg-ink text-bg" : "border-line-strong text-ink-soft bg-surface"}`}
        >
          {p}
        </li>
      ))}
    </ul>
  );
}

export function Partners() {
  return (
    <section data-reveal aria-label="Partners and credentials" className="container-page defer-render pb-[clamp(4.5rem,11vw,8rem)]">
      <div className="border-line border-t pt-12">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Who stands with us */}
          <div className="bg-surface-alt rounded-2xl p-7 sm:p-9">
            <h2 className="text-subtle mb-4 text-sm font-semibold tracking-[0.1em] uppercase">Supported by</h2>
            <Chips items={split(partners.supportedBy)} strong />
            <h2 className="text-subtle mt-9 mb-4 text-sm font-semibold tracking-[0.1em] uppercase">Worked with</h2>
            <Chips items={split(partners.workedWith)} />
          </div>

          {/* What we put on the record */}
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
      </div>
    </section>
  );
}
