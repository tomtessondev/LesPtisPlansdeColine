// Configuration centralisée du site
// Modifiez ce fichier pour changer les couleurs, polices et informations du site

export const siteConfig = {
  // Informations du site
  name: "Les Ptits Plans de Coline",
  description: "Décoratrice d'intérieur professionnelle spécialisée en rénovation, staging et conseil décoration. Transformez votre intérieur avec créativité et expertise.",
  url: "https://lespetitsplansdecoline.fr",
  
  // Contact
  contact: {
    email: "lesptitsplansdecoline@gmail.com",
    phone: "+33 6 81 95 84 12",
    phoneDisplay: "06 81 95 84 12",
    address: "Paris, France",
    serviceArea: "Interventions en Île-de-France",
  },

  // Réseaux sociaux
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },

  // Horaires
  hours: {
    weekdays: "Lundi - Vendredi: 9h00 - 18h00",
    saturday: "Samedi: Sur rendez-vous",
    sunday: "Dimanche: Fermé",
  },

  // SEO
  seo: {
    keywords: [
      "décoration intérieur",
      "décoratrice",
      "rénovation",
      "staging",
      "home staging",
      "conseil décoration",
      "architecte intérieur",
      "design intérieur",
      "Paris",
      "Île-de-France",
    ],
    author: "Coline",
  },
};

// Configuration des couleurs du thème
// Utilisez des couleurs Tailwind ou des valeurs hexadécimales
export const themeConfig = {
  colors: {
    // Couleur principale (utilisée pour les boutons, liens, etc.)
    primary: {
      DEFAULT: "gray-900", // Noir élégant
      hover: "gray-800",
      light: "gray-100",
    },
    
    // Couleur secondaire
    secondary: {
      DEFAULT: "gray-50",
      hover: "gray-100",
    },

    // Couleurs de texte
    text: {
      primary: "gray-900",
      secondary: "gray-600",
      muted: "gray-500",
      light: "gray-300",
    },

    // Couleurs de fond
    background: {
      primary: "white",
      secondary: "gray-50",
      dark: "gray-900",
    },

    // Couleurs d'accent
    accent: {
      success: "green-600",
      error: "red-600",
      warning: "yellow-600",
      info: "blue-600",
    },
  },

  // Configuration des polices
  fonts: {
    // Police principale pour le texte
    body: "var(--font-inter)",
    
    // Police pour les titres
    heading: "var(--font-playfair)",
  },

  // Tailles de police
  fontSize: {
    xs: "0.75rem",    // 12px
    sm: "0.875rem",   // 14px
    base: "1rem",     // 16px
    lg: "1.125rem",   // 18px
    xl: "1.25rem",    // 20px
    "2xl": "1.5rem",  // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem",    // 48px
  },

  // Espacements
  spacing: {
    section: "py-20",
    container: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
  },

  // Bordures et arrondis
  borderRadius: {
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    full: "rounded-full",
  },

  // Ombres
  shadows: {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    "2xl": "shadow-2xl",
  },

  // Transitions
  transitions: {
    fast: "transition-all duration-150",
    normal: "transition-all duration-300",
    slow: "transition-all duration-500",
  },
};

// Classes CSS réutilisables
export const commonClasses = {
  // Boutons
  button: {
    primary: `inline-flex items-center justify-center rounded-md bg-${themeConfig.colors.primary.DEFAULT} px-6 py-3 text-base font-medium text-white hover:bg-${themeConfig.colors.primary.hover} ${themeConfig.transitions.normal}`,
    secondary: `inline-flex items-center justify-center rounded-md border-2 border-${themeConfig.colors.primary.DEFAULT} px-6 py-3 text-base font-medium text-${themeConfig.colors.primary.DEFAULT} hover:bg-${themeConfig.colors.primary.DEFAULT} hover:text-white ${themeConfig.transitions.normal}`,
  },

  // Titres
  heading: {
    h1: `text-4xl sm:text-5xl lg:text-6xl font-bold ${themeConfig.fonts.heading} text-${themeConfig.colors.text.primary}`,
    h2: `text-3xl sm:text-4xl font-bold ${themeConfig.fonts.heading} text-${themeConfig.colors.text.primary}`,
    h3: `text-2xl font-bold ${themeConfig.fonts.heading} text-${themeConfig.colors.text.primary}`,
  },

  // Conteneurs
  container: themeConfig.spacing.container,
  section: themeConfig.spacing.section,

  // Cartes
  card: `bg-white ${themeConfig.borderRadius.md} ${themeConfig.shadows.md} hover:${themeConfig.shadows.xl} ${themeConfig.transitions.normal} overflow-hidden`,
};
