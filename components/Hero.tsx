import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col -mt-16 pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="hero.jpg"
          alt="Intérieur élégant"
          className="w-full h-full object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Spacer to push content to bottom */}
      <div className="flex-1"></div>

      {/* Content - Bottom */}
      <div className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <h6 className="font-bold font-[family-name:var(--font-Bethany-Elingston)] text-white mb-6 drop-shadow-lg">
                Agence d&apos;architecture d&apos;intérieur Guadeloupéene
              </h6>
              <p className="text-white/90 mb-8 drop-shadow-md">
              Vous souhaitez rénover entièrement votre appartement/maison ou simplement le/la décorer avec élégance ? Notre agence d&apos;architecture d&apos;intérieur est à votre écoute pour votre projet d&apos;aménagement.
              </p>        
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section - Bottom */}
      <div className="relative z-10 pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-white drop-shadow-lg">40+</div>
              <div className="text-sm text-white/80 mt-2">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-white drop-shadow-lg">4+</div>
              <div className="text-sm text-white/80 mt-2">Années d&apos;expérience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-white drop-shadow-lg">2</div>
              <div className="text-sm text-white/80 mt-2">Services proposés</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
