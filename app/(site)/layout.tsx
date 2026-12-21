import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/site/motion";
import { ldJson } from "@/lib/seo";

// Organisation + site web, reliés par leurs @id (Google relie ainsi les pages à la marque).
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organisation`,
      name: site.name,
      alternateName: ["RoO", "Roo"],
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` },
      slogan: site.signature,
      description: site.description,
      ...(site.contact.email ? { email: site.contact.email } : {}),
      ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
      address: { "@type": "PostalAddress", addressLocality: "Brazzaville", addressCountry: "CG" },
      areaServed: [
        { "@type": "Country", name: "République du Congo" },
        { "@type": "Place", name: "Afrique" },
      ],
      knowsAbout: ["Développement web", "Applications mobiles", "Logiciels sur mesure", "API", "Cloud", "DevOps", "Transformation numérique"],
      ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      url: site.url,
      name: site.name,
      alternateName: ["RoO", "Roo"],
      inLanguage: "fr",
      publisher: { "@id": `${site.url}/#organisation` },
    },
  ],
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-emerald focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(orgJsonLd)} />
    </MotionProvider>
  );
}
