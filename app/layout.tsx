import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import { introScript } from "@/lib/intro";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MUZAYA — Entreprise technologique au Congo | Applications, logiciels, API",
    template: "%s | MUZAYA",
  },
  description:
    "MUZAYA, entreprise informatique au Congo-Brazzaville : développement web et mobile, logiciels sur mesure, API, cloud et DevOps. Innover • Connecter • Développer.",
  keywords: [
    "entreprise informatique Congo",
    "développement web Congo",
    "création d'applications mobiles",
    "développement logiciel sur mesure",
    "création de sites web professionnels",
    "développement API",
    "solutions numériques pour entreprises",
    "DevOps Brazzaville",
  ],
  applicationName: "MUZAYA",
  alternates: { canonical: "/", languages: { "fr-FR": "/" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: "MUZAYA",
    title: "MUZAYA — Innover • Connecter • Développer",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "MUZAYA", description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#1F3A7A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* Sans JavaScript, les apparitions animées ne se déclenchent pas : on affiche tout. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}.intro{display:none!important}`}</style>
        </noscript>
        {children}
        <Script id="mz-intro" strategy="beforeInteractive">
          {introScript}
        </Script>
      </body>
    </html>
  );
}
