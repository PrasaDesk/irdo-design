import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

// Self-hosted at build time by next/font: no render-blocking Google Fonts request.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", weight: ["500", "700"], display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap" });

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ogImage = `${site.url}/og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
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
  robots: { index: true, follow: true },
  icons: { icon: `${basePath}/favicon.png`, apple: `${basePath}/favicon.png` },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfaf7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${devanagari.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
