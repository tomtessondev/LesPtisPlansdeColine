import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Clock, Euro } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { prestations } from "@/lib/data";

// Permet de générer des pages dynamiques même si elles ne sont pas dans generateStaticParams
export const dynamicParams = true;

export async function generateStaticParams() {
  return prestations.map((prestation) => ({
    slug: prestation.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const prestation = prestations.find((p) => p.slug === slug);
  
  if (!prestation) {
    return {
      title: "Prestation non trouvée",
    };
  }

  return {
    title: `${prestation.title} - Les Ptits Plans de Coline`,
    description: prestation.description,
  };
}

export default async function PrestationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const prestation = prestations.find((p) => p.slug === slug);

  if (!prestation) {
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
              href="/prestations"
              className="inline-flex items-center text-secondary-light hover:text-secondary transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux prestations
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
              <div>
                <h1 className="sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
                  {prestation.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  {prestation.price && (
                    <div className="flex items-center bg-primary-light rounded-lg">
                      <Euro className="h-5 w-5 mr-2 text-secondary-light" />
                      <div>
                        <p className=" text-secondary-lighter">Tarif</p>
                        <p className="font-semibold text-secondary">{prestation.price}</p>
                      </div>
                    </div>
                  )}
                  {prestation.duration && (
                    <div className="flex items-center bg-primary-light rounded-lg">
                      <Clock className="h-5 w-5 mr-2 text-secondary-light" />
                      <div>
                        <p className="text-secondary-lighter">Durée</p>
                        <p className="font-semibold text-secondary">{prestation.duration}</p>
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-xl text-secondary-light">
                  {prestation.description}
                </p>                
              </div>

              {/* Image de la prestation */}
              <div className="relative aspect-[4/3] rounded-3xl shadow-xl overflow-hidden border-3 border-secondary">
                <Image
                  src={prestation.image}
                  alt={prestation.title}
                  fill
                  className="object-contain bg-primary p-4"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-10 bg-primary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
              En détail
            </h2>
            <p className="text-lg text-secondary-light leading-relaxed mb-8">
              {prestation.fullDescription}
            </p>

            <h2 className="font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
              Ce que je fais pour vous
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Check className="h-6 w-6 text-yellow-700 mr-3 flex-shrink-0 " />
                <span className="text-secondary-light">Je viens chez vous pour discuter de votre projet</span>
              </li>
              <li className="flex items-start">
                <Check className="h-6 w-6 text-yellow-700 mr-3 flex-shrink-0 " />
                <span className="text-secondary-light">J&apos;analyse votre espace et vos besoins</span>
              </li>
              <li className="flex items-start">
                <Check className="h-6 w-6 text-yellow-700 mr-3 flex-shrink-0 " />
                <span className="text-secondary-light">Je vous propose des solutions adaptées à votre budget</span>
              </li>
              <li className="flex items-start">
                <Check className="h-6 w-6 text-yellow-700 mr-3 flex-shrink-0 " />
                <span className="text-secondary-light">Je vous accompagne tout au long du projet</span>
              </li>
              <li className="flex items-start">
                <Check className="h-6 w-6 text-yellow-700 mr-3 flex-shrink-0 " />
                <span className="text-secondary-light">Je reste disponible pour répondre à vos questions</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-4 bg-secondary text-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-bold font-[family-name:var(--font-Bethany-Elingston)] mb-2">
              Intéressé par une prestation ?
            </h2>
            <p className="text-lg text-primary-light mb-4 max-w-2xl mx-auto">
              Contactez-moi pour discuter de votre projet et obtenir un devis personnalisé
            </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-secondary px-4 py-1 text-primary hover:bg-secondary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border-1 border-black"
              >
                Demander un devis
              </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
