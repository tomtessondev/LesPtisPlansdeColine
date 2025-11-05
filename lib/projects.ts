import type { Prestation, Realisation } from "@/types";

// ============================================
// PRESTATIONS - Services offerts
// ============================================
export const prestations: Prestation[] = [
  {
    id: "1",
    slug: "etude-faisabilite",
    title: "Étude de Faisabilité",
    description: "Vous avez un projet de rénovation mais vous ne savez pas par où commencer ? Je vous aide à y voir plus clair !",
    fullDescription: "Avant de vous lancer dans les travaux, il est important de savoir si votre projet est réalisable. Je viens chez vous pour comprendre vos envies et analyser votre espace. Ensemble, nous regardons ce qui est possible de faire, ce qui pourrait poser problème (murs porteurs, installations existantes...) et combien cela pourrait coûter. Je vous fais ensuite des premiers dessins pour que vous puissiez visualiser le résultat. À la fin, vous saurez exactement si votre projet peut se réaliser et comment.",
    icon: "",
    price: "Sur devis",
    duration: "1-2 semaines",
    image: "/faisabilité.jpg",
  },
  {
    id: "2",
    slug: "dossier-conception",
    title: "Dossier de Conception",
    description: "Tous les plans et documents nécessaires pour que vos artisans puissent réaliser vos travaux sans problème.",
    fullDescription: "Une fois que vous avez décidé de vous lancer, je prépare un dossier complet avec tous les plans dont vos artisans auront besoin. Ce dossier contient les plans de votre futur aménagement, les plans pour l'électricien (où mettre les prises, les interrupteurs...), pour le plombier (robinets, évacuations...), pour le menuisier (placards, portes...), etc. J'y ajoute aussi des images de l'ambiance souhaitée et la liste précise des matériaux à utiliser (carrelage, peinture, parquet...). Avec ce dossier, vos artisans pourront vous faire des devis précis et réaliser exactement ce que vous voulez.",
    icon: "",
    price: "Sur devis",
    duration: "3-6 semaines",
    image: "/conception.jpg",
  },
];

// ============================================
// RÉALISATIONS - Projets réels
// ============================================
export const realisations: Realisation[] = [
  // Projet ANCIAUX
  {
    id: "anciaux",
    slug: "projet-anciaux",
    title: "Rénovation Maison Anciaux",
    description: "Transformation complète d'une maison familiale avec optimisation des espaces et création d'une ambiance chaleureuse et moderne.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/ANCIAUX/1.jpg",
    afterImage: "/IMAGE%20SITE/ANCIAUX/3.jpg",
    images: [
      "/IMAGE%20SITE/ANCIAUX/1.jpg",
      "/IMAGE%20SITE/ANCIAUX/3.jpg",
      "/IMAGE%20SITE/ANCIAUX/13.jpg",
      "/IMAGE%20SITE/ANCIAUX/14.jpg",
      "/IMAGE%20SITE/ANCIAUX/25.jpg",
      "/IMAGE%20SITE/ANCIAUX/26.jpg",
      "/IMAGE%20SITE/ANCIAUX/27.jpg",
      "/IMAGE%20SITE/ANCIAUX/40.jpg",
      "/IMAGE%20SITE/ANCIAUX/41.jpg",
    ],
    date: "2024",
    surface: "120m²",
  },

  // Projet APPART TOM
  {
    id: "appart-tom",
    slug: "appartement-tom",
    title: "Appartement Tom - Rénovation Complète",
    description: "Réaménagement total d'un appartement avec création d'espaces fonctionnels et design. Optimisation de chaque mètre carré.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.37.43%20(1).jpeg",
    afterImage: "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(1).jpeg",
    images: [
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.37.43%20(1).jpeg",
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(1).jpeg",
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(5).jpeg",
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(10).jpeg",
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(15).jpeg",
      "/IMAGE%20SITE/APPART%20TOM/WhatsApp%20Image%202023-11-21%20at%2021.39.04%20(20).jpeg",
    ],
    date: "2023",
    surface: "85m²",
  },

  // Projet CHARLUT
  {
    id: "charlut",
    slug: "projet-charlut",
    title: "Maison Charlut - Design Contemporain",
    description: "Création d'un intérieur contemporain et élégant avec des matériaux nobles et une palette de couleurs raffinée.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/CHARLUT/image-034.jpg",
    afterImage: "/IMAGE%20SITE/CHARLUT/image-035.jpg",
    images: [
      "/IMAGE%20SITE/CHARLUT/image-034.jpg",
      "/IMAGE%20SITE/CHARLUT/image-035.jpg",
      "/IMAGE%20SITE/CHARLUT/image-037.jpg",
      "/IMAGE%20SITE/CHARLUT/image-049.jpg",
      "/IMAGE%20SITE/CHARLUT/image-072.jpg",
      "/IMAGE%20SITE/CHARLUT/image-073.jpg",
    ],
    date: "2024",
    surface: "150m²",
  },

  // Projet DEFROISSARD
  {
    id: "defroissard",
    slug: "projet-defroissard",
    title: "Rénovation Defroissard",
    description: "Transformation d'un espace avec création d'une ambiance cosy et fonctionnelle. Optimisation de la luminosité naturelle.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/DEFROISSARD/11.jpg",
    afterImage: "/IMAGE%20SITE/DEFROISSARD/46.jpg",
    images: [
      "/IMAGE%20SITE/DEFROISSARD/11.jpg",
      "/IMAGE%20SITE/DEFROISSARD/46.jpg",
      "/IMAGE%20SITE/DEFROISSARD/47.jpg",
      "/IMAGE%20SITE/DEFROISSARD/55.jpg",
      "/IMAGE%20SITE/DEFROISSARD/56.jpg",
      "/IMAGE%20SITE/DEFROISSARD/ki%20(1).jpg",
      "/IMAGE%20SITE/DEFROISSARD/ki%20(3).jpg",
      "/IMAGE%20SITE/DEFROISSARD/ki%20(5).jpg",
    ],
    date: "2024",
    surface: "95m²",
  },

  // Projet DOUSOUTER
  {
    id: "dousouter",
    slug: "projet-dousouter",
    title: "Maison Dousouter",
    description: "Réaménagement complet avec création d'espaces de vie lumineux et accueillants. Design moderne et intemporel.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/DOUSOUTER/1.jpg",
    afterImage: "/IMAGE%20SITE/DOUSOUTER/3.jpg",
    images: [
      "/IMAGE%20SITE/DOUSOUTER/1.jpg",
      "/IMAGE%20SITE/DOUSOUTER/3.jpg",
      "/IMAGE%20SITE/DOUSOUTER/7.jpg",
      "/IMAGE%20SITE/DOUSOUTER/LP%20(1).jpg",
      "/IMAGE%20SITE/DOUSOUTER/LP%20(3).jpg",
      "/IMAGE%20SITE/DOUSOUTER/LP%20(5).jpg",
      "/IMAGE%20SITE/DOUSOUTER/LP%20(7).jpg",
    ],
    date: "2024",
    surface: "110m²",
  },

  // Projet ELICE - Salle de bain
  {
    id: "elice",
    slug: "salle-bain-elice",
    title: "Salle de Bain Elice - Design 3D",
    description: "Conception et réalisation d'une salle de bain moderne et fonctionnelle. Optimisation de l'espace avec des solutions sur-mesure.",
    category: "Conseil",
    beforeImage: "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-.jpg",
    afterImage: "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-%201.jpg",
    images: [
      "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-.jpg",
      "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-%201.jpg",
      "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-%202.jpg",
      "/IMAGE%20SITE/ELICE/3D%20salle%20de%20bain%20-%205.jpg",
    ],
    date: "2024",
    surface: "12m²",
  },

  // Projet COTTIN
  {
    id: "cottin",
    slug: "projet-cottin",
    title: "Rénovation Cottin",
    description: "Transformation d'un intérieur avec création d'une atmosphère chaleureuse et élégante. Choix de matériaux nobles.",
    category: "Rénovation",
    beforeImage: "/IMAGE%20SITE/COTTIN/2.jpg",
    afterImage: "/IMAGE%20SITE/COTTIN/de.jpg",
    images: [
      "/IMAGE%20SITE/COTTIN/2.jpg",
      "/IMAGE%20SITE/COTTIN/de.jpg",
      "/IMAGE%20SITE/COTTIN/gt.jpg",
      "/IMAGE%20SITE/COTTIN/MP.jpg",
    ],
    date: "2023",
    surface: "100m²",
  },

  // Projet Contenu Site - Planches tendances
  {
    id: "projet-complet",
    slug: "projet-design-complet",
    title: "Projet Design Complet - Planches Tendances",
    description: "Conception complète d'un intérieur avec planches tendances, perspectives 3D et coordination de tous les espaces.",
    category: "Conseil",
    beforeImage: "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PLANCHE%20TENDANCE%20SALON_002.webp",
    afterImage: "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PERSPECTIVE%20SALON.webp",
    images: [
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PLANCHE%20TENDANCE%20SALON_002.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PERSPECTIVE%20SALON.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PLANCHE%20TENDANCE%20CUISINE.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PERSPECTIVE%20CUISINE.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/PLANCHE%20TENDANCE%20CHAMBRE%20PARENTALE.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/CHAMBRE%20PARENTALE.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/SALLE%20DE%20BAIN%20PARENTALE.webp",
      "/IMAGE%20SITE/CONTENU%20SITE%20INTERNET%20COLINE%20TESSON/BUREAU.webp",
    ],
    date: "2024",
    surface: "140m²",
  },
];

// ============================================
// TÉMOIGNAGES
// ============================================
export const testimonials = [
  {
    id: "1",
    name: "Sophie Dubois",
    role: "Propriétaire",
    content: "Coline a transformé notre appartement au-delà de nos espérances. Son sens du détail et sa créativité ont fait toute la différence. Nous adorons notre nouveau chez-nous!",
    rating: 5,
  },
  {
    id: "2",
    name: "Marc Laurent",
    role: "Investisseur",
    content: "Grâce au home staging de Coline, mon bien s'est vendu en moins d'un mois au prix demandé. Un investissement très rentable!",
    rating: 5,
  },
  {
    id: "3",
    name: "Julie Martin",
    role: "Cliente",
    content: "Les conseils de Coline ont été précieux. Elle a su comprendre nos besoins et notre style pour créer un intérieur qui nous ressemble vraiment.",
    rating: 5,
  },
];
