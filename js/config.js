/* ============================================================
   CONFIG — c'est ici que tu personnalises le site
   (les textes longs sont directement dans index.html)
   ============================================================ */
window.CONFIG = {
  herName: "Christy",              // son prénom
  signature: "Ton amoureux",       // ta signature en bas de la lettre (ex : "Marc")

  // Valeurs proposées par défaut dans l'invitation (elle peut les changer)
  defaultDate: "2027-01-10",       // format AAAA-MM-JJ
  defaultTime: "19:30",            // format HH:MM

  // Photos (mets tes fichiers dans le dossier /photos)
  // Si une photo manque, un joli dégradé s'affiche à la place.
  heroPhotos: ["photos/hero-1.jpg", "photos/hero-2.jpg", "photos/hero-3.jpg"],

  moments: [
    { src: "photos/moment-1.jpg", caption: "Notre premier fou rire" },
    { src: "photos/moment-2.jpg", caption: "Ce jour-là, tu étais rayonnante" },
    { src: "photos/moment-3.jpg", caption: "Toi, tout simplement" },
    { src: "photos/moment-4.jpg", caption: "Mon endroit préféré : à côté de toi" },
    { src: "photos/moment-5.jpg", caption: "Et ce n'est que le début" }
  ],

  // Recevoir sa réponse :
  // 1) WhatsApp : ton numéro au format international SANS "+" ni espaces (ex : "2250700000000").
  //    Après l'envoi, un bouton lui permettra de t'envoyer le récap sur WhatsApp.
  whatsapp: "",
  // 2) (optionnel) Formspree : crée un formulaire gratuit sur formspree.io
  //    et colle l'URL ici (ex : "https://formspree.io/f/abcdwxyz") → tu reçois un e-mail.
  formspree: "",

  // Musique de fond (optionnel) : ex "music/notre-chanson.mp3"
  music: ""
};
