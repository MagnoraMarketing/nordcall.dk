import { routes } from "@/config/site";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-32">
      <div className="container max-w-2xl text-center">
        <p className="font-display text-7xl font-extrabold text-electric-500">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Siden findes ikke</h1>
        <p className="lead mt-4">Linket er måske forældet, eller siden er flyttet. Prøv en af disse i stedet.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={routes.home} arrow>Til forsiden</ButtonLink>
          <ButtonLink href={routes.features} variant="secondary">Funktioner</ButtonLink>
          <ButtonLink href={routes.contact} variant="secondary">Kontakt</ButtonLink>
        </div>
      </div>
    </section>
  );
}
