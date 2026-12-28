# Portfolio Éditorial — Modèle Multilingue (FR / EN / ES)

Un portfolio **moderne, élégant, rapide et ultra-simple à adapter**, conçu en HTML / CSS / JavaScript pur (zéro build, zéro `node_modules`) pour être **modifié en 2 minutes** et publié gratuitement sur **GitHub Pages**, **Vercel** ou **Netlify**.

> **Languages / Idiomas :** [Français](#-français) · [English](#-english) · [Español](#-español)

## Aperçu visuel / Visual Preview / Vista previa

| Shekhmira (`3:4`) | Portrait studio (`3:4`) | 01 · Kora Pay (`4:3`) |
| :---: | :---: | :---: |
| ![Shekhmira](assets/images/shekhmira.jpg) | ![Portrait studio](assets/images/portrait.jpg) | ![Kora Pay](assets/images/project-kora.jpg) |

| 02 · Terra & Form (`4:3`) | 03 · TerraLink Agro (`4:3`) | 04 · Voya Mobility (`4:3`) |
| :---: | :---: | :---: |
| ![Terra & Form](assets/images/project-terra.jpg) | ![TerraLink Agro](assets/images/project-terralink.jpg) | ![Voya Mobility](assets/images/project-voya.jpg) |

---

## 🇫🇷 Français

### Points forts
- **Un seul fichier à modifier** : [`config.js`](config.js) regroupe le nom, la photo, la bio, les projets, les expériences, les recommandations et les liens sociaux.
- **Multilingue natif (FR / EN / ES)** : changement de langue instantané sans recharger la page, mémorisé dans le navigateur.
- **Personnalisateur en direct** : cliquez sur l'icône de réglages (en haut à droite) pour tester votre nom, e-mail, ville, langue par défaut et palette d'accent (`terracotta`, `forest`, `cobalt`, `amber`, `espresso`), puis téléchargez votre `config.js` prêt à l'emploi.
- **Mode Clair & Sombre** : palettes éditoriales soigneusement équilibrées.
- **Études de cas complètes** : chaque projet s'ouvre dans une modale détaillée (Défi, Solution, Résultats, liens Live & GitHub, navigation clavier `←` / `→` / `Échap`).
- **Images incluses et optimisées** : 5 visuels haute qualité dans `assets/images/` (~755 Ko au total).
- **Déploiement automatique GitHub Pages** : workflow déjà configuré dans `.github/workflows/deploy.yml`.

### Adapter le template en 3 étapes
1. **Remplacez vos textes** dans [`config.js`](config.js) (ou utilisez le bouton *Personnaliser* en direct puis remplacez `config.js`).
2. **Remplacez vos images** dans `assets/images/` :
   - `portrait.jpg` (ratio `3:4` recommandé)
   - `project-*.jpg` (ratio `4:3` recommandé)
3. **Publiez sur GitHub** :
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USER/VOTRE-REPO.git
   git push -u origin main
   ```
   Puis activez **Settings → Pages → Source: GitHub Actions**.

📘 Consultez [**RECOMMANDATIONS.md**](RECOMMANDATIONS.md) pour l'analyse complète (UX, SEO, performance, adaptation selon votre métier et checklists).

---

## 🇬🇧 English

### Key Highlights
- **Single-file customization**: Edit only [`config.js`](config.js) to update your name, photo, bio, projects, experience, testimonials, and social links.
- **Built-in i18n (FR / EN / ES)**: Instant language switching persisted in `localStorage`.
- **Live template customizer**: Click the sliders icon (top right) to preview your name, email, city, default language, and accent palette (`terracotta`, `forest`, `cobalt`, `amber`, `espresso`), then download your ready-to-use `config.js`.
- **Light & Dark themes**: Warm alabaster and rich obsidian editorial palettes.
- **Interactive case-study modals**: Challenge, Solution, Outcome, live/repo links, and keyboard navigation (`←` / `→` / `Esc`).
- **Zero build step**: Works out of the box locally or on GitHub Pages, Vercel, and Netlify.

### Quick Start (3 steps)
1. Edit [`config.js`](config.js) (or use the live customizer drawer and download the generated file).
2. Replace the images inside `assets/images/` (`portrait.jpg` in `3:4`, `project-*.jpg` in `4:3`).
3. Push to GitHub and enable **Settings → Pages → Source: GitHub Actions**.

📘 See [**RECOMMANDATIONS.md**](RECOMMANDATIONS.md) for the full analysis, UX/SEO/performance recommendations, and customization checklist.

---

## 🇪🇸 Español

### Características principales
- **Personalización en un solo archivo**: Edita únicamente [`config.js`](config.js) para cambiar tu nombre, foto, biografía, proyectos, trayectoria, recomendaciones y redes sociales.
- **Multilingüe integrado (FR / EN / ES)**: Cambio de idioma instantáneo guardado automáticamente en el navegador.
- **Personalizador en vivo**: Haz clic en el icono de ajustes (arriba a la derecha) para probar tu nombre, correo, ciudad, idioma predeterminado y color de acento (`terracotta`, `forest`, `cobalt`, `amber`, `espresso`), y descarga tu archivo `config.js` listo para usar.
- **Modo claro y oscuro**: Paletas editoriales cálidas y de alto contraste.
- **Casos de estudio interactivos**: Modal detallada con Desafío, Solución, Resultados, enlaces y navegación por teclado (`←` / `→` / `Esc`).
- **Sin compilación**: Funciona al instante en local o en GitHub Pages, Vercel y Netlify.

### Adaptación rápida en 3 pasos
1. Edita [`config.js`](config.js) (o usa el personalizador en vivo para descargarlo).
2. Cambia las imágenes en `assets/images/` (`portrait.jpg` en `3:4` y `project-*.jpg` en `4:3`).
3. Sube el proyecto a GitHub y activa **Settings → Pages → Source: GitHub Actions**.

📘 Consulta [**RECOMMANDATIONS.md**](RECOMMANDATIONS.md) para ver el análisis completo y las recomendaciones en francés, inglés y español.

---

## Structure du projet / Project Structure / Estructura

```text
portfolio-template/
├── index.html                    # Structure HTML5 sémantique & SEO
├── styles.css                    # Design system CSS (clair/sombre, 5 accents, responsive)
├── config.js                     # Fichier unique de personnalisation (FR / EN / ES)
├── app.js                        # Moteur interactif, filtres, modales & customizer
├── assets/
│   └── images/
│       ├── portrait.jpg          # Portrait principal (3:4)
│       ├── project-kora.jpg      # Projet 01 (4:3)
│       ├── project-terra.jpg     # Projet 02 (4:3)
│       ├── project-terralink.jpg # Projet 03 (4:3)
│       └── project-voya.jpg      # Projet 04 (4:3)
├── .github/workflows/deploy.yml  # Déploiement automatique GitHub Pages
├── RECOMMANDATIONS.md            # Analyse & recommandations (FR / EN / ES)
├── README.md                     # Documentation multilingue
└── LICENSE                       # Licence MIT
```

## Licence / License / Licencia
MIT — libre d'utilisation, de modification et de partage.
