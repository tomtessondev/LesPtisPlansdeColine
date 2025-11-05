import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { baseMetadata, generateOrganizationSchema, generatePersonSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/config";

const bethanyElingston = localFont({
  src: "../Bethany Elingston.otf",
  variable: "--font-Bethany-Elingston",
  display: "swap",
  preload: true,
});

const ttHoves = localFont({
  src: "../TT Hoves Pro Trial Medium.ttf",
  variable: "--font-tt-hoves",
  display: "swap",
  preload: true,
});

const petitCochon = localFont({
  src: "../nf-le-petit-cochon-regular.ttf",
  variable: "--font-petit-cochon",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();
  const personSchema = generatePersonSchema();

  return (
    <html lang="fr" className={`${bethanyElingston.variable} ${ttHoves.variable} ${petitCochon.variable}`}>
      <head>
        {/* Données structurées pour le SEO */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        
        {/* Preconnect pour améliorer les performances */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" href="/logo_text.png" />
        <link rel="apple-touch-icon" href="/logo_text.png" />
        
        {/* Thème couleur pour mobile */}
        <meta name="theme-color" content="#F5F1E5" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
