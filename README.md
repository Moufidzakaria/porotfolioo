# 🚀 Portfolio Professionnel - Zakaria Moufid

Portfolio moderne et responsive développé avec Next.js 15, React, TypeScript, Tailwind CSS et MongoDB. Ce projet présente mes compétences de développeur full-stack avec un design professionnel et des fonctionnalités avancées.

## ✨ Fonctionnalités

- 🎨 **Design moderne et responsive** - Interface élégante adaptée à tous les appareils
- 🌓 **Mode sombre/clair** - Basculement fluide entre les thèmes avec persistance
- ⚡ **Animations fluides** - Micro-interactions avec Framer Motion
- 📧 **Formulaire de contact fonctionnel** - Stockage MongoDB et notifications email
- 🛡️ **Sécurisé et optimisé** - Validation des données, gestion d'erreurs, SEO optimisé
- 📱 **Mobile-first** - Design responsive avec breakpoints optimisés

## 🛠️ Technologies

### Frontend
- **Next.js 15** - Framework React avec App Router
- **React 18** - Bibliothèque UI avec hooks modernes
- **TypeScript** - Typage statique pour une meilleure maintenabilité
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations fluides et performantes
- **Shadcn/UI** - Composants UI modernes et accessibles

### Backend & Base de données
- **Next.js API Routes** - API RESTful intégrée
- **MongoDB** - Base de données NoSQL avec Mongoose ODM
- **Nodemailer** - Envoi d'emails pour les notifications

### Outils & Configuration
- **ESLint** - Linting du code
- **React Hook Form** - Gestion des formulaires
- **Zod** - Validation de schémas
- **Lucide React** - Icônes modernes

## 📁 Structure du projet

```
portfolio/
├── app/                    # App Router de Next.js 15
│   ├── api/               # Routes API
│   │   └── contact/       # API de contact
│   ├── globals.css        # Styles globaux
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Page d'accueil
├── components/            # Composants réutilisables
│   ├── layout/           # Composants de layout
│   │   ├── header.tsx    # En-tête avec navigation
│   │   └── footer.tsx    # Pied de page
│   ├── sections/         # Sections de la page
│   │   ├── hero.tsx      # Section héro
│   │   ├── about.tsx     # À propos
│   │   ├── projects.tsx  # Projets
│   │   └── contact.tsx   # Contact
│   ├── ui/               # Composants UI (shadcn)
│   └── theme-provider.tsx # Provider de thème
├── lib/                  # Utilitaires et configurations
│   ├── db.ts            # Configuration MongoDB
│   └── utils.ts         # Fonctions utilitaires
├── public/              # Assets statiques
└── types/               # Définitions TypeScript
```

## 🚀 Installation et lancement

### Prérequis
- Node.js 18+ et npm/yarn
- MongoDB (local ou Atlas)
- Compte email pour les notifications (optionnel)

### 1. Clone le projet
```bash
git clone https://github.com/votre-username/portfolio-zakaria.git
cd portfolio-zakaria
```

### 2. Installation des dépendances
```bash
npm install
# ou
yarn install
```

### 3. Configuration des variables d'environnement
```bash
cp .env.example .env.local
```

Modifiez `.env.local` avec vos configurations :

```env
# Base de données
MONGODB_URI=mongodb://localhost:27017/portfolio
# ou pour MongoDB Atlas :
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Email (optionnel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-app

# Next.js
NEXTAUTH_SECRET=votre-clé-secrète-très-sécurisée
NEXTAUTH_URL=http://localhost:3000
```

### 4. Lancement en développement
```bash
npm run dev
# ou
yarn dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📧 Configuration Email

Pour recevoir les notifications de contact :

### Gmail
1. Activez l'authentification à 2 facteurs
2. Générez un mot de passe d'application
3. Utilisez ce mot de passe dans `SMTP_PASS`

### Autres providers
- **SendGrid** : Utilisez vos clés API SendGrid
- **Mailgun** : Configuration SMTP Mailgun
- **Outlook** : smtp-mail.outlook.com

## 🏗️ Build et déploiement

### Build local
```bash
npm run build
npm start
```

### Déploiement Vercel

#### 1. Via Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

#### 2. Via GitHub (recommandé)
1. Connectez votre repo GitHub à Vercel
2. Configurez les variables d'environnement dans le dashboard
3. Le déploiement se fait automatiquement

#### Variables d'environnement Vercel
```env
MONGODB_URI=mongodb+srv://...
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe
NEXTAUTH_SECRET=clé-secrète-production
NEXTAUTH_URL=https://votre-domaine.vercel.app
```

### Autres plateformes
- **Netlify** : Utilisez `npm run build` et déployez le dossier `.next`
- **Railway** : Connectez votre repo et configurez les variables
- **Render** : Configuration automatique avec le `Dockerfile`

## 🐳 Docker (optionnel)

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/portfolio
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## 🔧 Personnalisation

### Modifier les informations personnelles
1. **Composant Hero** (`components/sections/hero.tsx`)
2. **Composant About** (`components/sections/about.tsx`)
3. **Projets** (`components/sections/projects.tsx`)

### Ajouter de nouveaux projets
```typescript
const newProject = {
  title: "Nom du projet",
  description: "Description détaillée",
  technologies: ["React", "Node.js"],
  features: ["Fonctionnalité 1", "Fonctionnalité 2"],
  links: { github: "#", demo: "#" }
};
```

### Personnaliser les couleurs
Modifiez `tailwind.config.ts` et `app/globals.css`

### Ajouter des sections
1. Créez un nouveau composant dans `components/sections/`
2. Importez et utilisez dans `app/page.tsx`
3. Ajoutez la navigation dans `components/layout/header.tsx`

## 📊 SEO et Performance

- ✅ Métadonnées optimisées
- ✅ Images optimisées avec Next.js Image
- ✅ Lazy loading automatique
- ✅ Bundle splitting
- ✅ Lighthouse Score 95+

## 🚦 Scripts disponibles

```bash
npm run dev          # Développement
npm run build        # Build production
npm run start        # Serveur production
npm run lint         # Linting
npm run lint:fix     # Correction automatique
```

## 🤝 Contribution

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

**Zakaria Moufid** - Développeur Full-Stack
- 📧 Email : [moufidzakaria92@gmail.com](mailto:moufidzakaria92@gmail.com)
- 📱 Téléphone : 06 88 61 10 05
- 🌐 Portfolio : [zakariam.vercel.app](https://zakariam.vercel.app)

---

⭐ Si ce projet vous a aidé, n'hésitez pas à lui donner une étoile sur GitHub !