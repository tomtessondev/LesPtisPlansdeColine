"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RealisationCard from "@/components/RealisationCard";
import { realisations } from "@/lib/data";

export default function RealisationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");

  const categories = ["Tous", ...Array.from(new Set(realisations.map((r) => r.category)))];

  const filteredRealisations =
    selectedCategory === "Tous"
      ? realisations
      : realisations.filter((r) => r.category === selectedCategory);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-6">
                Réalisations
              </h1>
              <p className="text-lg text-secondary-light max-w-3xl mx-auto">
                Découvrez les projets de décoration d&apos;intérieur. Chaque réalisation est unique 
                et reflète la personnalité des clients tout en optimisant leur espace de vie.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-2 bg-primary border-b border-secondary/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-secondary text-primary"
                      : "bg-primary-dark text-secondary hover:bg-primary-light"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Realisations Grid */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredRealisations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRealisations.map((realisation) => (
                  <RealisationCard key={realisation.id} realisation={realisation} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-secondary-light">Aucune réalisation trouvée dans cette catégorie.</p>
              </div>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-4">
                Quelques chiffres
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary">
                  {realisations.length}+
                </div>
                <div className="text-sm text-secondary-light mt-2">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary">100%</div>
                <div className="text-sm text-secondary-light mt-2">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary">5+</div>
                <div className="text-sm text-secondary-light mt-2">Années d&apos;expérience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary">3</div>
                <div className="text-sm text-secondary-light mt-2">Types de prestations</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
