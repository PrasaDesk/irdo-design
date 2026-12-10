import { Img } from "@/components/ui/Img";
import { footer } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-inverse-bg border-t border-white/10">
      <div className="container-page text-inverse-muted flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 text-sm">
        <div className="flex flex-wrap items-center gap-4">
          <Img name="brand-irdo-seal" alt="IRDO seal" sizes="44px" className="size-11 rounded-lg bg-white object-contain p-1" />
          <Img name="brand-shardashram" alt="Shardashram Foundation logo" sizes="44px" className="size-11 rounded-lg bg-white object-contain p-1" />
          <span>{footer.copyright}</span>
        </div>
        <p lang="hi">{footer.languages}</p>
      </div>
    </footer>
  );
}
