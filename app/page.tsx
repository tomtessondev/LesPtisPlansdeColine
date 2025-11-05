import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PrestationCard from "@/components/PrestationCard";
import RealisationCard from "@/components/RealisationCard";
import { prestations, realisations, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Prestations Section */}
        <section className="py-6 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Mes Prestations
              </h2>
              <p className="text-lg text-secondary-light max-w-2xl mx-auto">
                Des services sur-mesure pour transformer votre intérieur selon vos envies et votre budget
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {prestations.map((prestation) => (
                <PrestationCard key={prestation.id} prestation={prestation} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/prestations"
                className="inline-flex items-center text-secondary font-medium hover:gap-2 transition-all"
              >
                Voir toutes les prestations
                <ArrowRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Realisations Section */}
        <section className="py-2 bg-primary-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Réalisations
              </h2>
              <p className="text-lg text-secondary-light max-w-2xl mx-auto">
                Découvrez quelques-uns des projets récents et laissez-vous inspirer
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {realisations.slice(0, 3).map((realisation) => (
                <RealisationCard key={realisation.id} realisation={realisation} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/realisations"
                className="inline-flex items-center text-secondary font-medium hover:gap-2 transition-all"
              >
                Voir toutes les réalisations
                <ArrowRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Témoignages Clients
              </h2>
              <p className="text-lg text-secondary-light max-w-2xl mx-auto">
                Ce que mes clients disent de leur expérience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-primary-light rounded-xl p-6 shadow-sm border border-secondary/10"
                >
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-secondary-light mb-4 italic">
                    &quot;{testimonial.content}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-secondary">
                      {testimonial.name}
                    </p>
                    {testimonial.role && (
                      <p className="text-sm text-secondary-light">{testimonial.role}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary text-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] mb-6">
              Prêt à transformer votre intérieur ?
            </h2>
            <p className="text-lg text-primary-light mb-8 max-w-2xl mx-auto">
              Contactez-moi pour discuter de votre projet et obtenir un devis personnalisé
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-medium text-secondary hover:bg-primary-light transition-colors"
            >
              Demander un devis gratuit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
