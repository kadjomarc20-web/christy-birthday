# 💗 Joyeux anniversaire, Christy

Site surprise pour le 10 janvier, en **React + TypeScript + Vite + Tailwind 4 + Motion**.
Architecture reprise du site `restaurant` (mêmes briques : `data/`, `ui/`, `motion/`, `layout/`, `ThemeContext`).

## Le parcours

1. **Chargement** : un cœur se dessine (0 → 100 %), se remplit, bat, rétrécit, puis s'ouvre comme une fenêtre sur le site pendant que le rideau remonte.
2. **Accueil** : titre lettre par lettre, polaroïds qui suivent la souris, pluie de cœurs, bandeau défilant, cartes « chapitres ».
3. **Toi** : texte qui s'allume au scroll, 4 cartes 3D, cœur cliquable avec 12 raisons.
4. **Nous** : galerie horizontale épinglée au scroll.
5. **Invitation** : formulaire (bouton « Non » qui fuit) → lettre manuscrite qui s'écrit → téléchargement en PNG → pliage, enveloppe, sceau, « Demande envoyée avec succès ».

Mode **clair / sombre** (bouton lune/soleil, mémorisé), transitions entre pages, animations réduites si le téléphone le demande.

## Personnaliser : tout est dans `src/data/`

| Fichier | Contenu |
|---|---|
| `site.ts` | prénom, ta signature, date, **WhatsApp**, Formspree, musique, menu |
| `home.ts` | textes de l'accueil, polaroïds, bandeau, chapitres |
| `toi.ts` | la grande phrase, les 4 qualités, les 12 raisons |
| `nous.ts` | la galerie (photos + légendes) |
| `invitation.ts` | textes de l'invitation, envies proposées, textes du bouton « Non » |
| `motion.ts` | vitesse/intensité des animations |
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
├── pages/          Home, Toi, Nous, Invitation, NotFound — assemblent les composants
├── data/           TOUT le contenu modifiable
├── components/
│   ├── ui/         Button, Section, Field, Photo, HeartIcon
│   ├── motion/     FadeIn, TextReveal, WordsOnScroll, Stagger, Tilt, Magnetic, Marquee
│   ├── layout/     Layout, Navbar, NavLinks, MobileMenu, ThemeToggle, Footer, PageTransition
│   ├── effects/    HeartLoader, HeartsCanvas, MusicButton
│   ├── home/ toi/ nous/      sections propres à chaque page
│   └── invitation/ InviteForm, RunawayButton, MoodChips, Letter, Envelope, LetterOverlay
│                   + schema.ts (zod), letter.ts, message.ts, sendAnswer.ts
├── context/        ThemeContext (clair/sombre)
├── hooks/          useMediaQuery
├── lib/            cn, format (dates FR), asset, heart (tracé du cœur), burst (explosion de cœurs)
└── styles/         globals.css (palette claire + sombre)
```
