import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrestationCard from "@/components/PrestationCard";
import { prestations } from "@/lib/data";

export const metadata = {
  title: "Prestations - Les Ptits Plans de Coline",
  description: "Découvrez mes services de décoration d'intérieur : rénovation complète, home staging et conseil décoration.",
};

export default function PrestationsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
                Mes Prestations
              </h1>
              <p className="text-lg text-secondary-light max-w-3xl mx-auto">
                Des services sur-mesure adaptés à vos besoins et votre budget. 
                Que vous souhaitiez rénover entièrement votre intérieur, valoriser un bien pour la vente, 
                ou simplement obtenir des conseils déco, je vous accompagne à chaque étape.
              </p>
            </div>
          </div>
        </section>

        {/* Prestations Grid */}
        <section className="bg-primary mb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {prestations.map((prestation) => (
                <PrestationCard key={prestation.id} prestation={prestation} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
