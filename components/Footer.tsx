import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-primary-light hidden md:block">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* About Section - Takes more space */}
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="/logo_simple.png"
                  alt="Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-lg font-bold font-[family-name:var(--font-petit-cochon)] text-primary">
                Les Ptits Plans de Coline
              </h3>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-primary-light/90">
              Décoratrice d&apos;intérieur passionnée basée en Guadeloupe. Je transforme vos espaces en lieux uniques qui vous ressemblent, avec une expertise en rénovation, home staging et conseil décoration.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-light/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110" 
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-light/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110" 
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-light/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110" 
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-primary font-semibold text-base mb-4 font-[family-name:var(--font-Bethany-Elingston)]">
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link 
                  href="/prestations" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Prestations
                </Link>
              </li>
              <li>
                <Link 
                  href="/realisations" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Réalisations
                </Link>
              </li>
              <li>
                <Link 
                  href="/a-propos" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-primary font-semibold text-base mb-4 font-[family-name:var(--font-Bethany-Elingston)]">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/prestations/etude-faisabilite" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Étude de Faisabilité
                </Link>
              </li>
              <li>
                <Link 
                  href="/prestations/dossier-conception" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Dossier de Conception
                </Link>
              </li>
              <li>
                <Link 
                  href="/prestations/home-staging" 
                  className="text-sm hover:text-primary transition-colors inline-block hover:translate-x-1 duration-200"
                >
                  Home Staging
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-primary font-semibold text-base mb-4 font-[family-name:var(--font-Bethany-Elingston)]">
              Me Contacter
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:lesptitsplansdecoline@gmail.com" 
                  className="flex items-start group hover:text-primary transition-colors"
                >
                  <Mail className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm break-words">
                    lesptitsplansdecoline@gmail.com
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+33681958412" 
                  className="flex items-start group hover:text-primary transition-colors"
                >
                  <Phone className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">
                    +33 6 81 95 84 12
                  </span>
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Petit-Bourg<br />
                  Guadeloupe
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Visible on mobile */}
      <div className="border-t border-primary-light/20 md:border-t-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-primary-light/80 text-center sm:text-left">
              &copy; {new Date().getFullYear()} Les Ptits Plans de Coline. Tous droits réservés.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link 
                href="/mentions-legales" 
                className="hover:text-primary transition-colors"
              >
                Mentions Légales
              </Link>
              <span className="text-primary-light/40 hidden sm:inline">•</span>
              <Link 
                href="/mentions-legales#confidentialite" 
                className="hover:text-primary transition-colors"
              >
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
