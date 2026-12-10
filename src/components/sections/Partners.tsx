import { partners } from "@/content/site";

export function Partners() {
  return (
    <section data-reveal aria-label="Partners and credentials" className="container-page defer-render pb-[clamp(4.5rem,11vw,8rem)]">
      <div className="border-line grid gap-x-[72px] gap-y-8 border-t pt-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-subtle mb-5 text-sm font-semibold tracking-[0.1em] uppercase">Supported by</h2>
          <p className="mb-8 text-lg leading-[1.8]">{partners.supportedBy}</p>
          <h2 className="text-subtle mb-5 text-sm font-semibold tracking-[0.1em] uppercase">Worked with</h2>
          <p className="text-muted text-[17px] leading-[1.8]">{partners.workedWith}</p>
        </div>
        <div>
          <h2 className="font-display mb-5 text-[clamp(1.625rem,4vw,2.125rem)] font-medium tracking-[-0.02em]">{partners.trustTitle}</h2>
          <dl className="border-line border-b">
            {partners.trust.map((t) => (
              <div key={t.label} className="border-line flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t py-4 text-base">
                <dt className="font-medium">{t.label}</dt>
                <dd className="text-muted">
                  {"href" in t ? <a className="link-cta" href={t.href} rel="noopener">{t.value}</a> : t.value}
                  {"suffix" in t ? t.suffix : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
