import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Contact } from "@/components/sections/Contact";
import { Featured } from "@/components/sections/Featured";
import { Founder } from "@/components/sections/Founder";
import { Gallery } from "@/components/sections/Gallery";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Hero } from "@/components/sections/Hero";
import { Kashmir } from "@/components/sections/Kashmir";
import { Lesson } from "@/components/sections/Lesson";
import { News } from "@/components/sections/News";
import { Why } from "@/components/sections/Why";
import { Impact } from "@/components/sections/Impact";
import { Lanterns } from "@/components/sections/Lanterns";
import { Partners } from "@/components/sections/Partners";
import { Process } from "@/components/sections/Process";
import { SwitchOn } from "@/components/sections/SwitchOn";
import { Videos } from "@/components/sections/Videos";
import { Vision } from "@/components/sections/Vision";
import { Work } from "@/components/sections/Work";
import { site } from "@/content/site";
import videoItems from "@/content/videos.json";
import { getImage, hasImage } from "@/lib/images";

const isYouTube = (url: string) => url.includes("youtu");

const thumbUrl = (id: string) => {
  const name = `video-${id}`;
  if (!hasImage(name)) return undefined;
  const { widths } = getImage(name);
  return `${site.url}/images/${name}-${widths.find((w) => w >= 640) ?? widths[widths.length - 1]}.webp`;
};

// Structured data for search engines: the organisation and its video library.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.fullName,
      alternateName: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/favicon.png`,
      email: site.email,
      telephone: site.phones[0],
      address: { "@type": "PostalAddress", streetAddress: site.address.join(" "), addressLocality: "Pune", addressCountry: "IN" },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#org` },
    },
    ...videoItems.map((v) => ({
      "@type": "VideoObject",
      name: v.title,
      description: `${v.title}. ${v.meta}`,
      thumbnailUrl: thumbUrl(v.id),
      ...(isYouTube(v.url) ? { embedUrl: `https://www.youtube.com/embed/${v.id}` } : {}),
      contentUrl: v.url,
    })),
  ],
};

export default function HomePage() {
  return (
    <>
      <a href="#main" className="bg-ink text-inverse-ink sr-only z-50 rounded-pill px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Impact />
        <Vision />
        <Founder />
        <Process />
        <SwitchOn />
        <Work />
        <Featured />
        <Kashmir />
        <Lesson />
        <Gallery />
        <Videos />
        <News />
        <Why />
        <Lanterns />
        <GetInvolved />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
