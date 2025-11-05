# Guide de Configuration - Les Ptits Plans de Coline

Ce guide explique comment personnaliser facilement le site en modifiant les couleurs, polices et informations à un seul endroit.

## 📝 Configuration Centralisée

Tous les paramètres du site sont centralisés dans le fichier `lib/config.ts`. Vous pouvez modifier ce fichier pour changer toutes les informations du site.

### 🎨 Modifier les Couleurs

Ouvrez `lib/config.ts` et modifiez la section `themeConfig.colors` :

```typescript
colors: {
  primary: {
    DEFAULT: "gray-900",  // Couleur principale (boutons, liens)
    hover: "gray-800",    // Couleur au survol
    light: "gray-100",    // Variante claire
  },
  // ... autres couleurs
}
```

**Couleurs disponibles :**
- Utilisez les couleurs Tailwind : `gray-900`, `blue-600`, `green-500`, etc.
- Ou ajoutez vos propres couleurs hexadécimales dans `tailwind.config.ts`

### 🔤 Modifier les Polices

Les polices sont configurées dans `app/layout.tsx` et référencées dans `lib/config.ts` :

```typescript
fonts: {
  body: "var(--font-inter)",      // Police du texte
  heading: "var(--font-playfair)", // Police des titres
}
```

**Pour changer les polices :**
1. Ouvrez `app/layout.tsx`
2. Remplacez `Inter` et `Playfair_Display` par vos polices Google Fonts
3. Mettez à jour les variables dans `lib/config.ts`

### 📞 Modifier les Informations de Contact

Dans `lib/config.ts`, section `siteConfig.contact` :

```typescript
contact: {
  email: "votre-email@example.com",
  phone: "+33 X XX XX XX XX",
  phoneDisplay: "0X XX XX XX XX",
  address: "Votre adresse",
  serviceArea: "Zone d'intervention",
}
```

### 🌐 Modifier les Réseaux Sociaux

Dans `lib/config.ts`, section `siteConfig.social` :

```typescript
social: {
  facebook: "https://facebook.com/votre-page",
  instagram: "https://instagram.com/votre-compte",
  linkedin: "https://linkedin.com/in/votre-profil",
}
```

## 🎯 SEO - Référencement

### Métadonnées de Base

Les métadonnées SEO sont dans `lib/seo.ts`. Le fichier `baseMetadata` contient :
- Titre du site
- Description
- Mots-clés
- Open Graph (réseaux sociaux)
- Twitter Cards

### Données Structurées (Schema.org)

Le site inclut automatiquement des données structurées pour :
- ✅ Organisation (LocalBusiness)
- ✅ Personne (Coline)
- ✅ Services offerts
- ✅ Avis clients
- ✅ Fil d'Ariane (Breadcrumb)

Ces données aident Google à mieux comprendre votre site.

### Sitemap et Robots.txt

- **Sitemap** : Généré automatiquement à `/sitemap.xml`
- **Robots.txt** : Généré automatiquement à `/robots.txt`

Ces fichiers sont créés dynamiquement et incluent toutes vos pages.

### Google Search Console

1. Allez sur [Google Search Console](https://search.google.com/search-console)
2. Ajoutez votre site
3. Copiez le code de vérification
4. Ajoutez-le dans `lib/seo.ts` :
```typescript
verification: {
  google: "votre-code-ici",
}
```

## 📱 Optimisation Mobile (PWA)

Le site est configuré comme une Progressive Web App (PWA) :
- ✅ Installable sur mobile
- ✅ Fonctionne hors ligne (cache)
- ✅ Icône d'application
- ✅ Thème couleur personnalisé

Configuration dans `app/manifest.ts`.

## 🚀 Performance

### Images Optimisées

Toutes les images utilisent le composant `Image` de Next.js :
- Optimisation automatique
- Lazy loading
- Formats modernes (WebP)
- Responsive

### Polices Optimisées

Les polices Google Fonts sont :
- Préchargées (`preload: true`)
- Affichées avec `display: swap`
- Optimisées pour la performance

### Preconnect

Le site préconnecte aux domaines externes pour améliorer la vitesse :
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
```

## 🎨 Classes CSS Réutilisables

Le fichier `lib/config.ts` contient des classes CSS prédéfinies :

```typescript
commonClasses: {
  button: {
    primary: "...",   // Bouton principal
    secondary: "...", // Bouton secondaire
  },
  heading: {
    h1: "...",        // Titre H1
    h2: "...",        // Titre H2
    h3: "...",        // Titre H3
  },
  card: "...",        // Carte
  container: "...",   // Conteneur
  section: "...",     // Section
}
```

Utilisez ces classes dans vos composants pour une cohérence visuelle.

## 📊 Analytics (Optionnel)

### Google Analytics

1. Créez un compte [Google Analytics](https://analytics.google.com)
2. Obtenez votre ID de mesure (G-XXXXXXXXXX)
3. Ajoutez dans `app/layout.tsx` :

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

## 🔍 Checklist SEO

Avant de mettre en production :

- [ ] Modifier l'URL du site dans `lib/config.ts`
- [ ] Ajouter le code Google Search Console
- [ ] Vérifier les métadonnées de chaque page
- [ ] Tester sur mobile (responsive)
- [ ] Vérifier les images (alt text)
- [ ] Tester la vitesse (PageSpeed Insights)
- [ ] Soumettre le sitemap à Google
- [ ] Configurer Google Analytics
- [ ] Tester les liens sociaux (Open Graph)
- [ ] Vérifier l'accessibilité (WCAG)

## 🛠️ Outils Recommandés

- **PageSpeed Insights** : https://pagespeed.web.dev/
- **Google Search Console** : https://search.google.com/search-console
- **Schema Markup Validator** : https://validator.schema.org/
- **Mobile-Friendly Test** : https://search.google.com/test/mobile-friendly
- **Rich Results Test** : https://search.google.com/test/rich-results

## 📚 Ressources

- [Next.js SEO](https://nextjs.org/learn/seo/introduction-to-seo)
- [Schema.org](https://schema.org/)
- [Google SEO Guide](https://developers.google.com/search/docs)
- [Web.dev](https://web.dev/)

---

**Besoin d'aide ?** Consultez le README.md principal ou contactez le développeur.
