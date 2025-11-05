"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Prestations", href: "/prestations" },
  { name: "Réalisations", href: "/realisations" },
  { name: "À Propos", href: "/a-propos" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Considère qu'on est sorti du Hero après 80vh de scroll
      setIsScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-sm border-b transition-colors duration-300 ${
      isScrolled 
        ? 'bg-primary/95 border-secondary/20' 
        : 'bg-secondary/95 border-primary/20'
    }`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Title */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/logo_simple.png"
                  alt="Les ptits plans de Coline"
                  fill
                  className="object-cover"
                />
              </div>
            </Link>
            {/* Title - Hidden on smaller screens */}
            <span className={`text-xl font-bold font-[family-name:var(--font-petit-cochon)] whitespace-nowrap transition-colors duration-300 hidden lg:block ${
              isScrolled ? 'text-secondary' : 'text-primary'
            }`}>
              Les ptits plans de Coline
            </span>
          </div>



          {/* Desktop Navigation */}
          <div className="hidden sm:flex sm:items-center sm:space-x-6 lg:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled 
                    ? 'text-secondary-light hover:text-secondary' 
                    : 'text-primary-light hover:text-primary'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                isScrolled
                  ? 'bg-secondary text-primary hover:bg-secondary/90'
                  : 'bg-primary text-secondary hover:bg-primary-light'
              }`}
            >
              Demander un devis
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden">
            <button
              type="button"
              className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 transition-colors ${
                isScrolled ? 'text-secondary' : 'text-primary'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Ouvrir le menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden">
            <div className="space-y-1 pb-3 pt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors ${
                    isScrolled
                      ? 'text-secondary-light hover:bg-primary-dark hover:text-secondary'
                      : 'text-primary-light hover:bg-secondary-light hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className={`block mx-3 mt-2 rounded-md px-3 py-2 text-center text-base font-medium transition-colors ${
                  isScrolled
                    ? 'bg-secondary text-primary hover:bg-secondary/90'
                    : 'bg-primary text-secondary hover:bg-primary-light'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Demander un devis
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
