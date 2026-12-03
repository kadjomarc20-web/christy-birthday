# 💗 Joyeux anniversaire, Christy

Site surprise pour le 10 janvier : un cœur qui se dessine, une section sur elle, et une invitation à un rendez-vous qui se transforme en lettre manuscrite, puis se glisse dans une enveloppe.

## Personnaliser

| Quoi | Où |
|---|---|
| Prénom, signature, date/heure par défaut, WhatsApp, musique | `js/config.js` |
| Photos | dossier `photos/` (voir `photos/LISEZ-MOI.txt`) |
| Textes (héro, cartes « Ta gentillesse »…, invitation) | `index.html` |
| Les « raisons » du cœur cliquable | `js/main.js` → tableau `reasons` |
| Texte de la lettre | `js/main.js` → fonction `letterBlocks` |

## Recevoir sa réponse

- **WhatsApp** : mets ton numéro dans `whatsapp` (ex. `2250700000000`). Après l'envoi, elle a un bouton qui t'envoie le récap.
- **E-mail** (optionnel) : crée un formulaire gratuit sur formspree.io et colle l'URL dans `formspree`.

## Tester en local

```bash
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

## Mettre en ligne (gratuit)

- **Netlify Drop** : glisse le dossier sur app.netlify.com/drop → tu as un lien direct.
- **GitHub Pages** : Settings → Pages → choisir la branche → le site est sur `https://<pseudo>.github.io/christy-birthday/`.
