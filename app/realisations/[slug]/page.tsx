import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Tag, Home, Euro } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { realisations } from "@/lib/data";

// Permet de générer des pages dynamiques même si elles ne sont pas dans generateStaticParams
export const dynamicParams = true;

export async function generateStaticParams() {
  return realisations.map((realisation) => ({
    slug: realisation.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const realisation = realisations.find((r) => r.slug === slug);
  
  if (!realisation) {
    return {
      title: "Réalisation non trouvée",
    };
  }

  return {
    title: `${realisation.title} - Les Ptits Plans de Coline`,
    description: realisation.description,
  };
}

export default async function RealisationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const realisation = realisations.find((r) => r.slug === slug);

  if (!realisation) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        {/* Back Button */}
        <div className="bg-primary-light py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/realisations"
              className="inline-flex items-center text-secondary-light hover:text-secondary transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux réalisations
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary text-primary">
                <Tag className="w-4 h-4 mr-1" />
                {realisation.category}
              </span>
              <span className="inline-flex items-center text-sm text-secondary-light">
                <Calendar className="w-4 h-4 mr-1" />
                {realisation.date}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
              {realisation.title}
            </h1>
            
            <p className="text-xl text-secondary-light mb-8 max-w-3xl">
              {realisation.description}
            </p>

            {/* Project Details */}
            <div className="flex flex-wrap gap-4">
              {realisation.surface && (
                <div className="flex items-center bg-primary rounded-lg px-4 py-3 shadow-sm border border-secondary/10">
                  <Home className="h-5 w-5 mr-2 text-secondary-light" />
                  <div>
                    <p className="text-xs text-secondary-lighter">Surface</p>
                    <p className="font-semibold">{realisation.surface}</p>
                  </div>
                </div>
              )}
              {realisation.budget && (
                <div className="flex items-center bg-primary rounded-lg px-4 py-3 shadow-sm border border-secondary/10">
                  <Euro className="h-5 w-5 mr-2 text-secondary-light" />
                  <div>
                    <p className="text-xs text-secondary-lighter">Budget</p>
                    <p className="font-semibold">{realisation.budget}</p>
                  </div>
                </div>
              )}
              {realisation.client && (
                <div className="flex items-center bg-primary rounded-lg px-4 py-3 shadow-sm border border-secondary/10">
                  <div>
                    <p className="text-xs text-secondary-lighter">Client</p>
                    <p className="font-semibold">{realisation.client}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-8 text-center">
              Avant / Après
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Before */}
              <div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-4 border-black">
                  <div className="absolute top-4 left-4 bg-primary/90 px-3 py-1 rounded-lg z-10 text-secondary">
                    <span className="text-sm font-semibold">Avant</span>
                  </div>
                  <Image
                    src={realisation.beforeImage}
                    alt={`${realisation.title} - Avant`}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* After */}
              <div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-4 border-black">
                  <div className="absolute top-4 right-4 bg-secondary text-primary px-3 py-1 rounded-lg z-10">
                    <span className="text-sm font-semibold">Après</span>
                  </div>
                  <Image
                    src={realisation.afterImage}
                    alt={`${realisation.title} - Après`}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Additional Images */}
            {realisation.images.length > 2 && (
              <div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
                  Plus de photos
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {realisation.images.slice(2).map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-4 border-black"
                    >
                      <Image
                        src={image}
                        alt={`${realisation.title} - Photo ${index + 3}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary text-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] mb-6">
              Vous avez un projet similaire ?
            </h2>
            <p className="text-lg text-primary-light mb-8 max-w-2xl mx-auto">
              Contactez-moi pour discuter de votre projet et obtenir un devis personnalisé
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-medium text-secondary hover:bg-primary-light transition-colors border-4 border-black shadow-lg"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
