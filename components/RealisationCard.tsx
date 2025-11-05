import Link from "next/link";
import Image from "next/image";
import { Calendar, Tag } from "lucide-react";
import type { Realisation } from "@/types";

interface RealisationCardProps {
  realisation: Realisation;
}

export default function RealisationCard({ realisation }: RealisationCardProps) {
  return (
    <Link 
      href={`/realisations/${realisation.slug}`}
      className="group block bg-primary shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-secondary/10"
    >
      {/* Before/After Images */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-2 gap-0.5">
          {/* Before */}
          <div className="relative">
            <div className="absolute top-2 left-2 bg-primary/90 px-2 py-1 rounded text-xs font-semibold text-secondary z-10">
              Avant
            </div>
            <Image
              src={realisation.beforeImage}
              alt={`${realisation.title} - Avant`}
              fill
              className="object-cover"
            />
          </div>
          {/* After */}
          <div className="relative">
            <div className="absolute top-2 right-2 bg-secondary text-primary px-2 py-1 rounded text-xs font-semibold z-10">
              Après
            </div>
            <Image
              src={realisation.afterImage}
              alt={`${realisation.title} - Après`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-dark text-secondary">
            <Tag className="w-3 h-3 mr-1" />
            {realisation.category}
          </span>
          <span className="inline-flex items-center text-xs text-secondary-lighter">
            <Calendar className="w-3 h-3 mr-1" />
            {realisation.date}
          </span>
        </div>

        <h3 className="text-xl font-bold font-[family-name:var(--font-Bethany-Elingston)] text-secondary mb-2 group-hover:text-secondary/80 transition-colors">
          {realisation.title}
        </h3>
        
        <p className="text-secondary-light text-sm line-clamp-2">
          {realisation.description}
        </p>

        {(realisation.surface || realisation.budget) && (
          <div className="mt-4 pt-4 border-t border-secondary/10 flex gap-4 text-xs text-secondary-lighter">
            {realisation.surface && (
              <span>Surface: {realisation.surface}</span>
            )}
            {realisation.budget && (
              <span>Budget: {realisation.budget}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
