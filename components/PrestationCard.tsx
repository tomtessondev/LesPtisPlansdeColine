import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Prestation } from "@/types";

interface PrestationCardProps {
  prestation: Prestation;
}

export default function PrestationCard({ prestation }: PrestationCardProps) {
  return (
    <Link 
      href={`/prestations/${prestation.slug}`}
      className="group block bg-primary shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-secondary/10"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-primary">
        <Image
          src={prestation.image}
          alt={prestation.title}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
        {/* Prix en pastille */}
        {prestation.price && (
          <div className="absolutetext-primary px-4 py-2 rounded-full shadow-lg">
            <span className="text-sm font-semibold whitespace-nowrap">{prestation.price}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg sm:text-xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary group-hover:text-secondary/80 transition-colors mb-3">
          {prestation.title}
        </h3>
        
        <p className="text-secondary-light mb-4 line-clamp-3">
          {prestation.description}
        </p>

        {prestation.duration && (
          <p className="text-sm text-secondary-lighter mb-4">
            Durée: {prestation.duration}
          </p>
        )}

        <div className="inline-flex items-center text-secondary font-medium group-hover:gap-2 transition-all">
          En savoir plus
          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
