// ============================================================
// DA KIKA — Contenu éditable
// Modifiez ce fichier pour mettre à jour le site facilement
// ============================================================

export const brand = {
  name: "Da Kika",
  baseline: "Not Ordinary Bar",
  tagline: "La cantine italienne qui ne ressemble à rien d'autre.",
  // LOGO : remplacez cette valeur par le chemin vers votre fichier logo
  // Exemple : "/assets/logo-dakika.svg" ou une URL absolue
  logo: null as string | null,
  logoColor: "#F26522", // Couleur orange du logo pour le fallback SVG
  instagram: "https://www.instagram.com/dakika",
  phone: "+33 1 XX XX XX XX",   // REMPLACEZ par le vrai numéro
  email: "bonjour@dakika.fr",    // REMPLACEZ par le vrai email
};

export const location = {
  address: "12 rue de la Roquette",  // REMPLACEZ par la vraie adresse
  neighborhood: "Bastille, Paris 11e",
  city: "Paris",
  googleMapsUrl: "https://maps.google.com", // REMPLACEZ par le vrai lien Google Maps
  metro: "Bastille (lignes 1, 5, 8)",       // REMPLACEZ
  description: "En plein cœur du 11e, à deux pas de la place de la Bastille.",
  hasTerrace: true,
};

export const hours = [
  { days: "Lundi — Vendredi", time: "12h – 15h / 19h – 23h" },
  { days: "Samedi", time: "12h – 16h / 19h – 00h" },
  { days: "Dimanche", time: "12h – 16h (brunch)" },
  // REMPLACEZ par les vrais horaires
];

// RÉSERVATION : remplacez l'URL par votre lien de réservation réel
// Exemples : Resy, TheFork, OpenTable, Zenchef...
export const reservationUrl = "https://www.lafourchette.com"; // REMPLACEZ

export const menuCategories = [
  {
    id: "pastas",
    label: "Pâtes",
    icon: "🍝",
    color: "terra",
    description: "Fraîches, maison, généreuses.",
    items: [
      {
        name: "Cacio e Pepe classique",
        desc: "Spaghetti, pecorino affiné, poivre noir concassé. Rien de plus, rien de moins.",
        price: "14€",
        tag: "Signature",
      },
      {
        name: "Carbonara de Kika",
        desc: "Rigatoni, guanciale fumé, œuf de ferme, parmesan 24 mois.",
        price: "16€",
      },
      {
        name: "Amatriciana maison",
        desc: "Bucatini, sauce tomate San Marzano, guanciale, pecorino.",
        price: "15€",
      },
      {
        name: "Pâtes aux truffes",
        desc: "Tagliatelles fraîches, truffe noire d'été, beurre noisette, parmesan.",
        price: "22€",
        tag: "Coup de cœur",
      },
    ],
  },
  {
    id: "gnocchi",
    label: "Gnocchi",
    icon: "🥔",
    color: "olive",
    description: "Moelleux, fondants, irrésistibles.",
    items: [
      {
        name: "Gnocchi burrata & basilic",
        desc: "Gnocchi maison, burrata crémeuse, tomates confites, huile de basilic.",
        price: "17€",
        tag: "Best seller",
      },
      {
        name: "Gnocchi gratinés",
        desc: "Gnocchi dorés au four, fontina fondue, chapelure croustillante, sauge.",
        price: "16€",
      },
      {
        name: "Gnocchi aux champignons",
        desc: "Pleurotes sautés, thym, pecorino, huile de truffe.",
        price: "17€",
      },
    ],
  },
  {
    id: "arancini",
    label: "Arancini",
    icon: "🍊",
    color: "orange",
    description: "Croustillants dehors, fondants dedans.",
    items: [
      {
        name: "Arancini au ragù",
        desc: "Riz safran, cœur de ragù de bœuf, mozzarella filante. 3 pièces.",
        price: "12€",
        tag: "Classique",
      },
      {
        name: "Arancini végétariens",
        desc: "Ricotta, épinards, citron, pignons. 3 pièces.",
        price: "11€",
      },
      {
        name: "Arancini speck & fontina",
        desc: "Speck des Alpes, fontina fondante, poivre blanc. 3 pièces.",
        price: "13€",
      },
    ],
  },
  {
    id: "planches",
    label: "Planches",
    icon: "🧀",
    color: "warm",
    description: "À partager, à dévorer.",
    items: [
      {
        name: "Planche da Kika",
        desc: "Charcuteries italiennes, fromages affinés, olives, focaccia maison, pickles.",
        price: "24€",
        tag: "Pour 2",
      },
      {
        name: "Planche végétale",
        desc: "Burrata, tomates cerises, pesto, focaccia, légumes grillés, tapenade.",
        price: "19€",
        tag: "Pour 2",
      },
      {
        name: "Bruschette trio",
        desc: "Tomate & basilic / Foie de volaille & câpres / Ricotta & miel.",
        price: "14€",
      },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails",
    icon: "🍹",
    color: "orange",
    description: "Italiens, frais, bien dosés.",
    items: [
      {
        name: "Spritz Kika",
        desc: "Aperol, Prosecco, soda, orange. Notre version, un peu plus généreuse.",
        price: "12€",
        tag: "Signature",
      },
      {
        name: "Negroni Bianco",
        desc: "Gin, Campari blanc, vermouth dry, pamplemousse.",
        price: "13€",
      },
      {
        name: "Hugo Florentin",
        desc: "Prosecco, fleur de sureau, menthe fraîche, citron vert.",
        price: "11€",
      },
      {
        name: "Amaro Sour",
        desc: "Averna, jus de citron, sirop de miel, blanc d'œuf.",
        price: "13€",
      },
    ],
  },
];

export const ambianceFeatures = [
  {
    title: "La terrasse",
    desc: "Ouverte dès les premiers beaux jours. Pour déjeuner au soleil, un verre en main.",
    icon: "☀️",
  },
  {
    title: "Entre amis",
    desc: "Tables à partager, plats à diviser, cocktails à enchaîner. Da Kika c'est fait pour ça.",
    icon: "🥂",
  },
  {
    title: "Le midi",
    desc: "Formule déjeuner express, plat du jour, vin au verre. Parfait pour les actifs du quartier.",
    icon: "🕐",
  },
  {
    title: "La soirée",
    desc: "Ambiance qui monte doucement, musique italienne revisitée, cocktails jusqu'à minuit.",
    icon: "🌙",
  },
];

// Images placeholder — REMPLACEZ par vos vraies photos
// Format recommandé : JPG/WebP, ratio 16:9 pour le hero, carré ou portrait pour les autres
export const images = {
  hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85&fit=crop",
  concept: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&fit=crop",
  pasta: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80&fit=crop",
  gnocchi: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=80&fit=crop",
  arancini: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80&fit=crop",
  planche: "https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=800&q=80&fit=crop",
  cocktail: "https://images.unsplash.com/photo-1527761939622-933c972e9c84?w=800&q=80&fit=crop",
  terrace: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&fit=crop",
  ambiance1: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&q=80&fit=crop",
  ambiance2: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=80&fit=crop",
  ambiance3: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=900&q=80&fit=crop",
  ambiance4: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900&q=80&fit=crop",
};
