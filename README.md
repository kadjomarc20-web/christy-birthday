# 💗 Joyeux anniversaire, Christy

Site surprise pour le 10 janvier, en **React + TypeScript + Vite + Tailwind 4 + Motion**.
Architecture reprise du site `restaurant` (mêmes briques : `data/`, `ui/`, `motion/`, `layout/`, `ThemeContext`).

## Le parcours

0. **Écran d'entrée** : « Mets tes écouteurs », entrer avec ou sans le son.
1. **Chargement** : un cœur se dessine (0 → 100 %), se remplit, bat, rétrécit, puis s'ouvre comme une fenêtre sur le site pendant que le rideau remonte.
2. **Accueil** : titre lettre par lettre, polaroïds qui suivent la souris, pluie de cœurs, bandeau défilant, cartes « chapitres ».
3. **Toi** : texte qui s'allume au scroll, 4 cartes 3D, cœur cliquable avec 12 raisons.
4. **Photos** : rien qu'elle. Ses photos en polaroïds qui tournent en 3D au scroll (technique *Rotating On-Scroll Animations* de Codrops), son prénom en grand derrière.
5. **Invitation** : formulaire (bouton « Non » qui fuit) → lettre manuscrite qui s'écrit → téléchargement en PNG → pliage, enveloppe, sceau, « Demande envoyée avec succès ».

**Immersion** :
- **son** entièrement synthétisé (`src/lib/audio/`) : une berceuse de boîte à musique générée en direct, plus des bruitages (carillon, souffle entre les pages, papier qui se plie, sceau). Pour mettre votre chanson à la place, remplir `music` dans `site.ts`. Bouton son en bas à droite ;
- **défilement fluide** (Lenis, `src/lib/smoothScroll.ts`), désactivé si le téléphone demande moins d'animations ;
- **inclinaison du téléphone** : polaroïds et taches de couleur bougent avec le gyroscope (la souris sur ordinateur) ;
- **vibrations** (Android) quand elle clique sur le cœur, accepte, ou quand le sceau se pose.

Mode **clair / sombre** (bouton lune/soleil, mémorisé), animations réduites si le téléphone le demande.

**Transitions entre les pages** (même cycle que le kit *Interlude* de Codrops) : la transition couvre l'écran, la page change dessous, puis la transition la dévoile. Trois au choix :
- `heart` (par défaut) : un cœur grandit depuis le clic, puis la page s'ouvre en cœur au centre ;
- `velvet` : rideau de théâtre en velours (vers l'invitation) ;
- `columns` : colonnes qui montent puis repartent (cartes « chapitres »).

Un lien choisit sa transition avec `data-transition="velvet"` (ou `transition="velvet"` sur `Button`). Le bouton retour du navigateur rejoue l'ouverture en cœur.

## Personnaliser : tout est dans `src/data/`

| Fichier | Contenu |
|---|---|
| `site.ts` | prénom, ta signature, date, **WhatsApp**, Formspree, musique, menu |
| `home.ts` | textes de l'accueil, polaroïds, bandeau, chapitres |
| `toi.ts` | la grande phrase, les 4 qualités, les 12 raisons |
| `photos.ts` | ses photos et leurs légendes |
| `invitation.ts` | textes de l'invitation, envies proposées, textes du bouton « Non » |
| `motion.ts` | vitesse/intensité des animations, transition par défaut, angles de la galerie 3D |
| `src/components/invitation/letter.ts` | le texte de la lettre |

**Photos** → `public/photos/` (voir `LISEZ-MOI.txt`). **Musique** → `public/music/`.

## Recevoir sa réponse

- `whatsapp` dans `site.ts` : après l'envoi, elle a un bouton qui t'envoie le récap.
- `formspree` (optionnel) : tu reçois aussi un e-mail.
Sans l'un des deux, tu ne reçois rien (la réponse reste seulement sur son téléphone).

## Commandes

```bash
npm install
npm run dev       # développement → http://localhost:5173
npm run build     # version finale dans dist/
npm run preview   # tester la version finale
```

## Mettre en ligne

- **Netlify** (le plus simple) : `npm run build`, puis glisse le dossier `dist/` sur app.netlify.com/drop.
- **Vercel** : importer le dépôt, rien à configurer (`vercel.json` fourni).
- **GitHub Pages** : `BASE_PATH=/christy-birthday/ npm run build`, puis publier `dist/`.

## Architecture

```
src/
├── app/            App (chargement → site) et router (pages chargées à la demande)
├── pages/          Home, Toi, Photos, Invitation, NotFound — assemblent les composants
├── data/           TOUT le contenu modifiable
├── components/
│   ├── ui/         Button, Section, Field, Photo, HeartIcon
│   ├── motion/     FadeIn, TextReveal, WordsOnScroll, Stagger, Tilt, Magnetic, Marquee
│   ├── layout/     Layout, Navbar, NavLinks, MobileMenu, ThemeToggle, Footer
│   ├── effects/    EntryGate, HeartLoader, HeartsCanvas, GlowBlobs, MusicButton
│   ├── transitions/ TransitionLayer (le moteur) + heart, velvet, columns (une transition par fichier)
│   ├── home/ toi/ photos/    sections propres à chaque page (photos : RotatingGallery, RotatingPhoto)
│   └── invitation/ InviteForm, RunawayButton, MoodChips, Letter, Envelope, LetterOverlay
│                   + schema.ts (zod), letter.ts, message.ts, sendAnswer.ts
├── context/        ThemeContext (clair/sombre)
├── hooks/          useMediaQuery, useTilt (souris ou gyroscope)
├── lib/            cn, format (dates FR), asset, heart, burst, haptics, orientation, smoothScroll
│   └── audio/      engine (Web Audio), ambient (berceuse), sfx (bruitages), sound (allumé/coupé)
└── styles/         globals.css (palette claire + sombre)
```
