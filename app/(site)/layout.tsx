import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/site/motion";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Roo!",
  url: site.url,
  logo: `${site.url}/icon.svg`,
  slogan: site.signature,
  description: site.description,
  ...(site.contact.email ? { email: site.contact.email } : {}),
  ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  address: { "@type": "PostalAddress", addressLocality: "Brazzaville", addressCountry: "CG" },
  areaServed: ["CG", "Afrique"],
  sameAs: site.social.map((s) => s.href),
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-emerald focus:px-4 focus:py-2 focus:text-white">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </MotionProvider>
  );
}
