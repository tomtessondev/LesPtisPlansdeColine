# Les Ptits Plans de Coline - Site Portfolio

Site web portfolio pour Coline, décoratrice d'intérieur professionnelle. Ce site présente ses services, réalisations et permet aux clients de la contacter facilement.

## 🚀 Technologies Utilisées

- **Framework**: Next.js 14+ (App Router)
- **Langage**: TypeScript
- **Styling**: Tailwind CSS
- **Formulaires**: React Hook Form + Zod
- **Email**: Resend
- **Icônes**: Lucide React
- **Déploiement**: Vercel (recommandé)

## 📋 Fonctionnalités

### Pages Principales
- ✅ **Accueil** - Hero section, aperçu des prestations et réalisations
- ✅ **Prestations** - Catalogue des services avec pages détaillées
- ✅ **Réalisations** - Galerie de projets avec filtres par catégorie
- ✅ **À Propos** - Présentation de Coline, valeurs et parcours
- ✅ **Contact** - Formulaire de contact avec envoi d'email
- ✅ **Mentions Légales** - Informations légales et politique de confidentialité

### Fonctionnalités Techniques
- ✅ Design responsive (mobile-first)
- ✅ SEO optimisé avec métadonnées
- ✅ Formulaire de contact avec validation
- ✅ Envoi d'emails via Resend
- ✅ Navigation sticky avec menu mobile
- ✅ Animations et transitions fluides
- ✅ TypeScript pour la sécurité du code

## 🛠️ Installation

### Prérequis
- Node.js 18+ 
- npm ou pnpm

### Étapes d'installation

1. **Cloner le projet** (si applicable)
```bash
cd les-ptits-plans-coline
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créer un fichier `.env.local` à la racine du projet:
```bash
cp .env.local.example .env.local
```

Puis éditer `.env.local` et ajouter votre clé API Resend:
```env
RESEND_API_KEY=re_votre_cle_api_ici
```

Pour obtenir une clé API Resend:
1. Créer un compte sur [resend.com](https://resend.com)
2. Aller dans API Keys
3. Créer une nouvelle clé API
4. Copier la clé dans `.env.local`

4. **Lancer le serveur de développement**
```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📧 Configuration Email

### Avec Resend (Recommandé)

#### Mode Test (Configuration actuelle)
Le formulaire est configuré pour fonctionner en mode test avec Resend:

1. **Créer un compte** sur [resend.com](https://resend.com)
2. **Générer une clé API** dans les paramètres
3. **Ajouter la clé** dans `.env.local`:
```env
RESEND_API_KEY=re_votre_cle_api
```

⚠️ **Important en mode test:**
- Les emails ne peuvent être envoyés qu'à l'adresse email vérifiée de votre compte Resend
- L'adresse `from` doit être `onboarding@resend.dev`
- Configuration actuelle dans `app/api/contact/route.ts`:
```typescript
from: "onboarding@resend.dev",
to: ["tom.tesson.dev@gmail.com"], // Remplacer par VOTRE email vérifié
```

#### Mode Production (Avec domaine vérifié)

Pour envoyer des emails à n'importe quelle adresse:

1. **Vérifier votre domaine** sur [resend.com/domains](https://resend.com/domains)
2. **Ajouter les enregistrements DNS** fournis par Resend
3. **Modifier** `app/api/contact/route.ts`:
```typescript
from: "Les Ptits Plans de Coline <contact@votredomaine.com>",
to: ["contact@lespetitsplansdecoline.fr"], // Email de destination
```

### Test du formulaire

1. Remplir le formulaire sur `/contact`
2. Vérifier votre boîte email (celle configurée dans `to:`)
3. Vous devriez recevoir un email avec les détails du message

## 🎨 Personnalisation

### Modifier les données

Les données des prestations et réalisations sont dans `lib/data.ts`. Modifier ce fichier pour:
- Ajouter/modifier des prestations
- Ajouter/modifier des réalisations
- Modifier les témoignages

### Ajouter des images

1. Placer les images dans le dossier `public/images/`
2. Mettre à jour les chemins dans `lib/data.ts`
3. Les images seront automatiquement optimisées par Next.js

### Modifier les couleurs

Les couleurs sont définies dans `app/globals.css`. Modifier les variables CSS pour changer le thème.

### Modifier les informations de contact

Mettre à jour les informations dans:
- `components/Footer.tsx`
- `app/contact/page.tsx`
- `app/mentions-legales/page.tsx`

## 📱 Structure du Projet

```
les-ptits-plans-coline/
├── app/                          # Pages et routes Next.js
│   ├── api/contact/             # API route pour le formulaire
│   ├── prestations/             # Pages prestations
│   ├── realisations/            # Pages réalisations
│   ├── a-propos/                # Page à propos
│   ├── contact/                 # Page contact
│   ├── mentions-legales/        # Page mentions légales
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Page d'accueil
│   └── globals.css              # Styles globaux
├── components/                   # Composants React
│   ├── Header.tsx               # En-tête avec navigation
│   ├── Footer.tsx               # Pied de page
│   ├── Hero.tsx                 # Section hero
│   ├── ContactForm.tsx          # Formulaire de contact
│   ├── PrestationCard.tsx       # Carte prestation
│   └── RealisationCard.tsx      # Carte réalisation
├── lib/                         # Utilitaires et données
│   ├── data.ts                  # Données mock
│   ├── utils.ts                 # Fonctions utilitaires
│   └── validations.ts           # Schémas de validation
├── types/                       # Types TypeScript
│   └── index.ts                 # Définitions de types
└── public/                      # Fichiers statiques
    └── images/                  # Images du site
```

## 🚀 Déploiement

### Déploiement sur Vercel (Recommandé)

1. Créer un compte sur [vercel.com](https://vercel.com)
2. Connecter votre repository Git
3. Configurer les variables d'environnement:
   - Ajouter `RESEND_API_KEY` dans les settings
4. Déployer!

Le site sera automatiquement déployé à chaque push sur la branche principale.

### Build de production local

```bash
npm run build
npm start
```

## 📝 Scripts Disponibles

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Créer un build de production
- `npm start` - Lancer le serveur de production
- `npm run lint` - Vérifier le code avec ESLint

## 🔧 Prochaines Étapes

### Phase 1 - MVP (Complété ✅)
- [x] Pages principales
- [x] Navigation et footer
- [x] Formulaire de contact fonctionnel
- [x] Design responsive
- [x] Images optimisées

### Phase 2 - Améliorations (À venir)
- [ ] Ajouter de vraies images HD
- [ ] Implémenter un système de blog
- [ ] Ajouter des animations avancées (Framer Motion)
- [ ] Intégrer Google Analytics
- [ ] Ajouter un système de filtres avancés pour les réalisations
- [ ] Créer une galerie lightbox pour les images

### Phase 3 - Optimisations (À venir)
- [ ] Optimisation SEO avancée
- [ ] Tests automatisés
- [ ] Mode sombre
- [ ] Internationalisation (i18n)
- [ ] PWA (Progressive Web App)

## 📞 Support

Pour toute question ou problème:
- Email: lesptitsplansdecoline@gmail.com
- Téléphone: +33 6 81 95 84 12

## 📄 Licence

Ce projet est privé et propriétaire. Tous droits réservés © 2025 Les Ptits Plans de Coline.

---

**Développé avec ❤️ pour Coline**
