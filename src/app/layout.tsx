import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { Analytics } from "@/components/ui/Analytics";
import { LanternMode } from "@/components/ui/LanternMode";
import { site } from "@/content/site";

// Self-hosted at build time by next/font: no render-blocking Google Fonts request.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", weight: ["500", "700"], display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });

// Google Analytics 4 measurement ID (G-XXXXXXXXXX). Without it no analytics code is loaded.
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ogImage = `${site.url}/og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "solar lantern", "Bhaskar solar lantern", "replace kerosene lamps", "solar light for villages", "off-grid lighting",
    "tribal communities", "visually impaired training", "IRDO", "Shardashram Foundation", "Pune NGO", "clean energy India",
  ],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  category: "nonprofit",
  formatDetection: { telephone: true, email: true, address: false },
  manifest: `${basePath}/manifest.webmanifest`,
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: site.title,
    description: site.description,
    url: `${site.url}/`,
    images: [{ url: ogImage, width: 1200, height: 630, alt: "A student studies by solar lantern light" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [ogImage] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: {
    icon: [{ url: `${basePath}/favicon.png`, type: "image/png" }],
    shortcut: `${basePath}/favicon.png`,
    apple: `${basePath}/favicon.png`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${devanagari.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <LanternMode>{children}</LanternMode>
        <Analytics />
      </body>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
