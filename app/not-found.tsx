import { ButtonLink, Container } from "@/components/site/ui";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <main className="flex-1">
    <section className="bg-night pb-28 pt-44 text-ivory">
      <Container className="text-center">
        <p className="font-display text-7xl font-extrabold text-emerald">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page introuvable</h1>
        <p className="mt-3 text-ivory/65">La page demandée n&apos;existe pas ou a été déplacée.</p>
        <ButtonLink href="/" className="mt-8">
          Retour à l&apos;accueil
        </ButtonLink>
      </Container>
    </section>
    </main>
    <Footer />
    </>
  );
}
