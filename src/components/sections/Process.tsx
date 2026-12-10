import { steps, uses } from "@/content/site";

export function Process() {
  return (
    <section data-reveal aria-label="How it works" className="container-page pb-[clamp(4.5rem,11vw,8rem)]">
      <ol className="border-line border-b">
        {steps.map((s) => (
          <li key={s.n} className="border-line grid gap-x-12 gap-y-2 border-t py-8 md:grid-cols-[56px_160px_1fr] md:items-baseline">
            <span className="font-display text-brand font-medium">{s.n}</span>
            <h3 className="font-display text-[28px] font-medium tracking-[-0.01em]">{s.title}</h3>
            <p className="text-muted text-[17px] leading-[1.65]">{s.text}</p>
          </li>
        ))}
      </ol>
      <ul className="text-muted mt-12 flex flex-wrap gap-x-7 gap-y-2.5 text-[15px]">
        <li className="text-ink font-medium">One lantern, many uses:</li>
        {uses.map((u) => <li key={u}>{u}</li>)}
      </ul>
    </section>
  );
}
