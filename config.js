/**
 * ═══════════════════════════════════════════════════════════
 *  CONFIGURATION — Modifie tout ici pour personnaliser le site
 *
 *  HÉBERGEMENT (GitHub Pages) : uploade dans ton repo lolomaiwenn :
 *  index.html, config.js, script.js, styles.css, .nojekyll  ← important !
 *  images/image1.jpg … image6.jpg, images/backgrounds/fond-defaut.jpg
 * ═══════════════════════════════════════════════════════════
 */
const SITE_CONFIG = {
  // Si ton site est sur monsite.com/mon-dossier/ → mets basePath: "/mon-dossier"
  // Sur GitHub Pages (username.github.io/NOM-DU-REPO/) → laisse "" (détection auto)
  basePath: "",

  // ── Identité ──
  prenom: "Maiwenn",
  initiales: "M.",
  surnom: "ma belle", // utilisé dans certains textes
  auteur: "Ton amoureux", // signature des messages

  // ── Dates importantes (format YYYY-MM-DD) ──
  dateRencontre: "2025-11-03", // ← change cette date
  dateAnniversaire: "2010-07-14", // anniversaire de Maiwenn (optionnel)

  // ── Hero ──
  hero: {
    eyebrow: "Bienvenue dans ton univers",
    titre: "Maiwenn",
    sousTitre:
      "Un endroit rien que pour toi — souvenirs, surprises, et tout ce que tu mérites.",
    cta: "Explorer",
  },

  // ── Statistiques (compteurs animés) ──
  stats: [
    { label: "Raisons de t'aimer", valeur: 100, suffixe: "+" },
    { label: "Souvenirs à garder", valeur: 999, suffixe: "" },
    { label: "Sourires offerts", valeur: 24, suffixe: "/7" },
  ],

  // ── Ce que je vois en toi (6 cartes) ──
  qualites: [
    {
      icon: "✦",
      titre: "Ta lumière",
      texte: "Tu illumines les journées les plus simples. Ta présence transforme l'ordinaire en précieux.",
    },
    {
      icon: "♡",
      titre: "Ta douceur",
      texte: "Tu rends le monde plus calme, plus chaleureux. À tes côtés, tout semble plus juste.",
    },
    {
      icon: "☽",
      titre: "Ton éclat",
      texte: "Intelligente, drôle, magnifique — tu es tout ça à la fois, et bien plus encore.",
    },
    {
      icon: "🌸",
      titre: "Ta force",
      texte: "Tu avances avec grâce même quand c'est difficile. J'admire ta résilience chaque jour.",
    },
    {
      icon: "✨",
      titre: "Ton sourire",
      texte: "C'est mon son préféré au monde. Un sourire qui reste en mémoire.",
    },
    {
      icon: "🦋",
      titre: "Ton âme",
      texte: "Authentique, profonde, unique. Personne ne te ressemble, et c'est ta plus belle magie.",
    },
  ],

  // ── Frise chronologique ──
  timeline: [
    {
      date: "Novembre 2025",
      titre: "Notre rencontre",
      texte: "Le jour où tout a commencé. Un regard, un sourire, et plus rien n'était pareil.",
    },
    {
      date: "Novembre 2025",
      titre: "Premiers moments ensemble",
      texte: "Les premières sorties, les premières conversations jusqu'au bout de la nuit.",
    },
    {
      date: "2026",
      titre: "On s'est rapprochés",
      texte: "Chaque jour un peu plus. La complicité est devenue notre langage.",
    },
    {
      date: "Aujourd'hui",
      titre: "Ensemble",
      texte: "Et ce n'est que le début. Le plus beau reste à écrire, main dans la main.",
    },
  ],

  // ── Galerie (textes seulement — les photos sont dans index.html : images/image1.jpg…) ──
  // ⚠️ NE METS PAS de "src: file://..." ici — ça casse le site sur GitHub !
  galerie: [
    {
      alt: "Notre premier souvenir",
      categorie: "ensemble",
      legende: "Un moment qu'on n'oubliera pas",
    },
    {
      alt: "Haha",
      categorie: "elle",
      legende: "Ton plus beau sourire",
    },
    {
      alt: "Aventure",
      categorie: "ensemble",
      legende: "La premiere fois qu'on c'est vu",
    },
    {
      alt: "Douceur",
      categorie: "ensemble",
      legende: "Les petits instants qui comptent",
    },
    {
      alt: "Éclat",
      categorie: "elle",
      legende: "Tu dors mon chat ?",
    },
    {
      alt: "Bientôt",
      categorie: "voyage",
      legende: "Notre prochaine destination ? Croatie !",
    },
  ],

  // ── Playlist (liens Spotify/YouTube ou titres seuls) ──
  musique: {
    activerLecteur: true,
    pisteDefaut: "",
    titre: "Notre bande-son",
    dossier: "audio", // musique1.mp3, musique2.mp3…
    pistes: [
      { titre: "Chanson 1", artiste: "Niro", url: "audio/musique1.mp3" },
      { titre: "Chanson 2", artiste: "Hugel Salto", url: "audio/musique2.mp3" },
      { titre: "Chanson 3", artiste: "Tk , Gambi", url: "audio/musique3.mp3" },
    ],
  },

  // ── Messages aléatoires (bouton « surprise ») ──
  compliments: [
    "Tu es la plus belle personne que je connaisse.",
    "Chaque jour avec toi est un cadeau.",
    "Ton sourire illumine ma journée.",
    "Je suis fou de toi, Maiwenn.",
    "Tu mérites tout le bonheur du monde.",
    "Merci d'être exactement comme tu es.",
    "Avec toi, tout a plus de sens.",
    "avec toi je me sens moi meme.",
    "Je t'aime plus qu'hier, moins que demain.",
    "Tu rends ma vie extraordinaire.",
  ],

  // ── Lettres « Ouvre quand… » ──
  lettres: [
    {
      titre: "Ouvre quand tu es triste",
      contenu:
        "Respire. Je suis là, même à distance. Tu es plus forte que tu ne le crois. Ce moment passera, et je serai toujours à tes côtés. ♡",
    },
    {
      titre: "Ouvre quand tu me manques",
      contenu:
        "Je pense à toi en ce moment même. Ferme les yeux — on est ensemble quelque part, dans un souvenir ou un rêve. Bientôt, pour de vrai.",
    },
    {
      titre: "Ouvre quand tu as besoin de rire",
      contenu:
        "Tu te souviens de ce moment où on a ri jusqu'à pleurer ? Refais-le dans ta tête. Et sache que je ferais n'importe quoi pour te revoir sourire.",
    },
    {
      titre: "Ouvre quand tu doutes de toi",
      contenu:
        "Tu es capable de choses incroyables. Je crois en toi plus que tu ne le crois toi-même. Tu es Maiwenn — et c'est déjà extraordinaire.",
    },
  ],

  // ── Bucket list (rêves à deux) ──
  bucketList: [
    { texte: "Voir un coucher de soleil ensemble", fait: false },
    { texte: "Partir en voyage", fait: false },
    { texte: "Cuisiner un repas de A à Z", fait: false },
    { texte: "Regarder les étoiles toute une nuit", fait: false },
    { texte: "Aller à Walygator", fait: false },
    { texte: "Vivre ensemble", fait: false },
    { texte: "S'aimer toute la vie", fait: false },
    { texte: "Allez faire du Shooping ensemble", fait: false },
    { texte: "Allez au Cinéma ensemble", fait: false },
    { texte: "fondée une famille", fait: false },
  ],

  // ── Petits secrets sur elle (quiz fun) ──
  funFacts: [
    { question: "Sa fleur préféré ?", reponse: "Tulipe / Lys" },
    { question: "Son plat préféré ?", reponse: "Patte Féta" },
    { question: "Ce qui la fait rire ?", reponse: "Moi bien sûr mdr !" },
    { question: "Son rêve ?", reponse: "Mmmhh sois être avec moi pour toujours sois réussir dans sa vie a mes coter hihi" },
  ],

  // ── Message final ──
  messageFinal: {
    titre: "Un mot pour toi",
    texte: `Maiwenn, ce site n'est qu'un reflet de ce que tu représentes pour moi : quelque chose de rare, de beau, et de profondément précieux.<br><br>Merci d'exister. Merci d'être toi. Chaque jour à tes côtés est une aventure que je ne voudrais pas manquer.<br><br>Je t'aime. ♡`,
    signature: "Avec tout mon amour",
  },

  // ── Options par défaut du site ──
  options: {
    themeDefaut: "rose", // rose | lavande | ocean | gold | light
    fondDefaut: "images/backgrounds/fond-defaut.jpg", // photo de fond au chargement
    overlayFond: 0.6, // assombrissement sur les photos (0 à 0.9)
    particules: true,
    musiqueAuto: false,
    confettiSecret: true, // bouton caché dans le footer
  },

  // ── Réseaux / liens (optionnel) ──
  liens: {
    spotify: "",
    instagram: "",
    carteSurprise: "", // lien vers une autre surprise
  },
};
