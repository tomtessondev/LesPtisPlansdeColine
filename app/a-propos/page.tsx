import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, Lightbulb, Users, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "À Propos - Les Ptits Plans de Coline",
  description: "Découvrez Coline, décoratrice d'intérieur passionnée. Mon approche, mes valeurs et ma vision de la décoration d'intérieur.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
                  À Propos de Coline
                </h1>
                <p className="text-lg text-secondary-light mb-6">
                  Décoratrice d&apos;intérieur passionnée depuis plus de 5 ans, je transforme vos espaces 
                  en lieux de vie qui vous ressemblent. Mon approche allie créativité, fonctionnalité 
                  et respect de votre budget.
                </p>
                <p className="text-lg text-secondary-light mb-8">
                  Chaque projet est une nouvelle aventure où j&apos;écoute vos envies, analyse vos besoins
                  et crée des solutions sur-mesure pour faire de votre intérieur un espace unique et harmonieux.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-secondary px-6 py-3 text-base font-medium text-primary hover:bg-secondary/90 transition-colors"
                >
                  Travaillons ensemble
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>

              {/* Photo de Coline */}
              <div className="relative aspect-square rounded-full shadow-2xl overflow-hidden border-8 border-white">
                <Image
                  src="/Profil_Coline.jpeg"
                  alt="Coline - Décoratrice d'intérieur"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Mes Valeurs
              </h2>
              <p className="text-lg text-secondary-light max-w-2xl mx-auto">
                Ce qui guide mon travail au quotidien
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Passion</h3>
                <p className="text-secondary-light">
                  Chaque projet est réalisé avec amour et dévouement pour créer des espaces exceptionnels
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Créativité</h3>
                <p className="text-secondary-light">
                  Des solutions innovantes et personnalisées pour chaque client et chaque espace
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Écoute</h3>
                <p className="text-secondary-light">
                  Une attention particulière à vos besoins, vos envies et votre mode de vie
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Excellence</h3>
                <p className="text-secondary-light">
                  Un travail de qualité avec un suivi rigoureux pour garantir votre satisfaction
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section className="py-20 bg-primary-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Mon Approche
              </h2>
              <p className="text-lg text-secondary-light max-w-2xl mx-auto">
                Une méthodologie éprouvée pour des résultats exceptionnels
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-primary rounded-xl p-8 shadow-sm border border-secondary/10">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                  01
                </div>
                <h3 className="text-xl font-semibold mb-3">Écoute & Analyse</h3>
                <p className="text-secondary-light">
                  Je prends le temps de comprendre vos besoins, votre style de vie et vos aspirations
                  pour créer un projet qui vous ressemble vraiment.
                </p>
              </div>

              <div className="bg-primary rounded-xl p-8 shadow-sm border border-secondary/10">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                  02
                </div>
                <h3 className="text-xl font-semibold mb-3">Création & Design</h3>
                <p className="text-secondary-light">
                  Je conçois des solutions créatives et fonctionnelles, en optimisant chaque espace 
                  et en respectant votre budget.
                </p>
              </div>

              <div className="bg-primary rounded-xl p-8 shadow-sm border border-secondary/10">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                  03
                </div>
                <h3 className="text-xl font-semibold mb-3">Réalisation & Suivi</h3>
                <p className="text-secondary-light">
                  Je coordonne tous les aspects du projet et assure un suivi rigoureux jusqu&apos;à 
                  la livraison finale de votre espace transformé.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Mon Parcours
              </h2>
            </div>

            <div className="space-y-8">
              <div className="border-l-4 border-secondary pl-6">
                <div className="text-sm text-secondary-lighter mb-1">2019 - Présent</div>
                <h3 className="text-xl font-semibold mb-2">Décoratrice d&apos;Intérieur Indépendante</h3>
                <p className="text-secondary-light">
                  Création de Les Ptits Plans de Coline. Plus de 50 projets réalisés avec succès 
                  pour des particuliers et professionnels.
                </p>
              </div>

              <div className="border-l-4 border-secondary/30 pl-6">
                <div className="text-sm text-secondary-lighter mb-1">2017 - 2019</div>
                <h3 className="text-xl font-semibold mb-2">Designer d&apos;Intérieur Junior</h3>
                <p className="text-secondary-light">
                  Expérience en agence de design, travail sur des projets résidentiels et commerciaux.
                </p>
              </div>

              <div className="border-l-4 border-secondary/30 pl-6">
                <div className="text-sm text-secondary-lighter mb-1">2014 - 2017</div>
                <h3 className="text-xl font-semibold mb-2">Formation en Design d&apos;Intérieur</h3>
                <p className="text-secondary-light">
                  Diplôme en décoration et design d&apos;intérieur, spécialisation en aménagement d&apos;espaces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary text-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] mb-6">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-lg text-primary-light mb-8 max-w-2xl mx-auto">
              Contactez-moi pour discuter de vos idées et transformer votre intérieur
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
