# MyLMS - Plateforme d'apprentissage

Une plateforme LMS moderne construite avec Next.js 15, permettant d'héberger et de diffuser des cours aux formats HTML, JSX et Markdown.

## 🚀 Fonctionnalités

- ✅ Support de plusieurs formats de cours : **HTML**, **JSX** et **Markdown**
- ✅ Interface moderne et responsive
- ✅ Navigation intuitive et rapide
- ✅ Organisation par catégories
- ✅ Métadonnées enrichies (niveau, durée, catégorie)
- ✅ Cours HTML et JSX interactifs, exécutés dans un cadre isolé du reste du site
- ✅ Performance optimale avec Next.js 15

## 📋 Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn

## 🛠️ Installation

1. Clonez le repository
```bash
git clone <url-du-repo>
cd TEST-1
```

2. Installez les dépendances
```bash
npm install
```

3. Lancez le serveur de développement
```bash
npm run dev
```

4. Ouvrez votre navigateur à l'adresse [http://localhost:3000](http://localhost:3000)

## 📚 Comment ajouter un cours

### Étape 1 : Créer un fichier

Créez un fichier dans le dossier `courses/` avec l'une des extensions suivantes :
- `.md` pour Markdown
- `.html` pour HTML
- `.jsx` pour JSX/React

### Étape 2 : Ajouter les métadonnées

Ajoutez un bloc de métadonnées (frontmatter) au début du fichier :

```yaml
---
title: Titre de votre cours
description: Une description courte et claire
category: Développement Web
level: Débutant
duration: 2 heures
---
```

### Étape 3 : Écrire le contenu

Écrivez votre contenu après les métadonnées :

#### Exemple Markdown (`.md`)
```markdown
---
title: Mon cours
description: Description
category: Web
level: Débutant
duration: 1h
---

# Mon premier cours

Voici le contenu en **Markdown**.
```

#### Exemple HTML (`.html`)
```html
---
title: Mon cours HTML
description: Description
category: Web
level: Intermédiaire
duration: 2h
---

<h1>Mon cours HTML</h1>
<p>Contenu <strong>HTML</strong> personnalisé avec styles inline.</p>
```

#### Exemple JSX (`.jsx`)
```jsx
---
title: Mon cours React
description: Description
category: React
level: Avancé
duration: 3h
---

import { useState } from 'react';

export default function MonCours() {
  const [points, setPoints] = useState(0);
  return <button onClick={() => setPoints(points + 1)}>Points : {points}</button>;
}
```

Un cours JSX doit exporter son composant principal avec `export default`. Les classes Tailwind sont disponibles. Pour utiliser une autre bibliothèque, installez-la d'abord avec `npm install`.

#### Limites des cours HTML et JSX

Les cours sont isolés du site : `localStorage`, `sessionStorage` et les cookies n'y sont pas disponibles.

### Étape 4 : Actualiser

Avec `npm run dev`, rechargez la page et votre cours apparaît dans la liste. Sur un site en ligne, il faut relancer `npm run build` (ou redéployer).

## 📂 Structure du projet

```
TEST-1/
├── app/                    # Pages Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── about/             # Page à propos
│   └── courses/           # Pages des cours
│       ├── page.tsx       # Liste des cours
│       └── [id]/          # Détail d'un cours
├── components/            # Composants React
│   ├── Navbar.tsx         # Barre de navigation
│   └── CourseCard.tsx     # Carte de cours
├── lib/                   # Utilitaires
│   └── courses.ts         # Fonctions de gestion des cours
├── courses/               # 📚 VOS COURS ICI
│   ├── *.md              # Cours Markdown
│   ├── *.html            # Cours HTML
│   └── *.jsx             # Cours JSX
└── public/               # Fichiers statiques
```

## 🎨 Personnalisation

### Changer le nom et le logo

1. **Nom de la plateforme** : Modifiez dans `components/Navbar.tsx` et `app/layout.tsx`
2. **Logo** : Remplacez l'icône SVG dans `components/Navbar.tsx`
3. **Couleurs** : Les couleurs sont définies avec Tailwind CSS dans chaque composant

### Ajouter des fonctionnalités

La plateforme est extensible. Vous pouvez ajouter :
- Système d'authentification
- Base de données pour les cours
- Système de progression
- Quiz et évaluations
- Commentaires et notes

## 🚀 Déploiement

### Vercel (recommandé)

```bash
npm install -g vercel
vercel
```

### Build manuel

```bash
npm run build
npm start
```

## 📝 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée la version de production
- `npm start` - Lance le serveur de production
- `npm run lint` - Vérifie le code avec ESLint

## 🛡️ Technologies utilisées

- **Next.js 15** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles utilitaires
- **React Markdown** - Rendu Markdown
- **Gray Matter** - Parsing des métadonnées

## 📖 Exemples de cours

Le projet inclut 3 cours d'exemple :
1. **Introduction au HTML** (Markdown)
2. **CSS Moderne et Flexbox** (HTML)
3. **Composants React** (JSX)

Vous pouvez les modifier ou les supprimer selon vos besoins.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.

## 💡 Support

Pour toute question ou problème, ouvrez une issue sur GitHub.

---

**Créé avec Next.js**
