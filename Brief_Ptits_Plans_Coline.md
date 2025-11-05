# Les Ptits Plans de Coline

**Site Portfolio - Décoratrice d'Intérieur**

---

## 1. Stack Technique

- **Framework**: Next.js 14+
- **Styling**: Tailwind CSS
- **Langage**: TypeScript (recommandé)
- **Formulaires**: React Hook Form
- **Validation**: Zod
- **Images**: Next.js Image Optimization
- **Email**: Resend ou EmailJS (service gratuit/freemium)
- **Déploiement**: Vercel

---

## 2. Structure des Pages

### Pages Publiques

- **Accueil** - Héro section avec portfolio en avant, CTA (Demande de devis)
- **Prestations** - Catalogue des services (rénovation, staging, conseil)
- **Réalisations / Portfolio** - Galerie avant/après, filtres par type
- **À Propos** - Bio de Coline, style, approche design
- **Contact** - Formulaire de contact + infos (téléphone, email, localisation)
- **Blog** (optionnel) - Conseils décoration, tendances, case studies

### Pages Secondaires

- **Détail Prestation** - Description complète, tarifs, durée, processus
- **Détail Réalisation** - Images haute résolution, story du projet
- **Mentions Légales** - Politique de confidentialité

---

## 3. Composants React à Développer

- Navigation/Header - Menu sticky avec logo
- Footer - Liens, contact, réseaux sociaux
- Hero Section - Image bannière + texte accrocheur
- Galerie/Carrousel - Images avant/après
- Carte Prestation - Card avec icône, titre, description
- Formulaire Contact - Avec validation et envoi email (Resend/EmailJS)
- CTA Button - Bouton appel à action réutilisable
- Testimonials/Avis - Section témoignages clients
- Navbar Mobile - Menu burger responsif
- Image Slider - Pour réalisations/portfolio
- Modale/Lightbox - Pour galerie haute résolution

---

## 4. Fonctionnalités Requises

- **Responsive Design** - Mobile first (Tailwind)
- **SEO** - Métadonnées, Open Graph, sitemap
- **Performance** - Image optimization, lazy loading
- **Formulaire Contact** - Validation + envoi email automatique
- **Galerie Responsive** - Filtrage par catégorie
- **Pagination** - Si nombreuses réalisations
- **Animations subtiles** - Fade in, scroll effects (Framer Motion optionnel)
- **Contact & Localisation** - Google Maps intégré ou embed simple

---

## 5. Formulaire de Contact - Configuration

### Service d'Email

**Option 1: Resend (Recommandé)**
- Service gratuit pour 100 emails/jour
- Intégration Next.js simple
- API key dans .env.local

**Option 2: EmailJS**
- Gratuit et sans backend
- Fonctionne directement en frontend
- Pas d'API key secrète requise

### Champs du Formulaire

- Nom (texte)
- Email (email)
- Téléphone (optionnel)
- Sujet (select: Devis, Question, Autre)
- Message (textarea)
- Bouton Envoyer

### Flux

1. Utilisateur remplit le formulaire
2. Validation côté client (Zod)
3. Envoi via API route Next.js ou EmailJS
4. Email reçu par Coline
5. Confirmation affichée à l'utilisateur (toast/modale)
6. Optionnel: Email de confirmation auto au client

---

## 6. Structure de Fichiers

```
les-ptits-plans-coline/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Accueil)
│   ├── prestations/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── realisations/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── a-propos/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── mentions-legales/
│   │   └── page.tsx
│   ├── api/
│   │   └── contact/
│   │       └── route.ts (si utilisation Resend)
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── GaleryPrestation.tsx
│   ├── ContactForm.tsx
│   ├── PrestatioCard.tsx
│   ├── RealisationCard.tsx
│   ├── Testimonials.tsx
│   ├── Navigation.tsx
│   ├── MobileMenu.tsx
│   └── ...
├── public/
│   ├── images/
│   ├── icons/
│   └── ...
├── lib/
│   ├── utils.ts
│   └── validations.ts
├── types/
│   └── index.ts
├── .env.local (API keys)
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## 7. Contenu à Préparer

- Photos HD avant/après (minimum 8-12 réalisations)
- Descriptions des prestations (2-3 paragraphes chacune)
- Bio professionnelle de Coline
- Tarifs et offres (si public)
- Témoignages/avis clients (optionnel)
- Contact et localisation
- Textes accroches/descriptifs
- Couleur primaire/palette design
- Logo ou version textuelle du nom

---

## 8. Considérations Design & UX

- **Palette de couleurs** - Choisir 2-3 couleurs primaires élégantes
- **Typographie** - Polices modernes (Google Fonts)
- **Whitespace** - Espace généreuse pour design épuré
- **CTA évidents** - Boutons en contraste, visibles
- **Navigation intuitive** - Simple et claire
- **Performance** - Pages < 3s de chargement
- **Accessibilité** - WCAG 2.1 AA (contraste, alt text, etc.)

---

## 9. Configuration Email - Instructions Pratiques

### Avec Resend

1. S'inscrire sur https://resend.com
2. Générer une API key
3. Ajouter à `.env.local`: `RESEND_API_KEY=xxx`
4. Créer une route API: `/app/api/contact/route.ts`
5. Utiliser le SDK Resend pour envoyer les emails

### Avec EmailJS

1. S'inscrire sur https://www.emailjs.com/
2. Créer un service (Gmail, Outlook, etc.)
3. Créer un template d'email
4. Ajouter à `.env.local`: `NEXT_PUBLIC_EMAILJS_SERVICE_ID=xxx` et `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=xxx`
5. Appeler EmailJS directement depuis le formulaire React

---

## 10. Priorités de Développement

**Phase 1 (MVP)**
1. Pages principales (Accueil, Prestations, Réalisations, Contact, À propos)
2. Navigation + Footer
3. Formulaire Contact fonctionnel avec envoi email
4. Responsive design basique
5. Images optimisées

**Phase 2 (Améliorations)**
1. Galerie avec filtres
2. Animations subtiles
3. SEO complète
4. Blog articles
5. Témoignages clients

**Phase 3 (Polish)**
1. Dark mode
2. Analytics
3. Optimisation performance
4. Tests

---

**Ce brief est prêt à être transmis à une IA pour développement! 🚀**
