export type Language = "fr" | "ar";
export type Localized = Record<Language, string>;
export type Gift = {
  id: string;
  name: Localized;
  description?: Localized;
  price?: Localized;
  image?: string;
};

// Données fictives : personnalisez ce fichier avant de partager votre invitation.
// Les dates ISO incluent un décalage UTC qui fait autorité pour l’affichage et le calendrier.
export const invitation = {
  id: "ines-adam-2027",
  names: { fr: ["Inès", "Adam"], ar: ["إيناس", "آدم"] },
  initials: { fr: "I & A", ar: "إ & آ" },
  artwork: { paper: "./images/papier.webp", palace: "./images/palais.webp" },
  photo: "./images/couple.jpg",
  photoAlt: {
    fr: "Un couple de mariés au bord de la mer, photographie d’illustration",
    ar: "عروسان على شاطئ البحر، صورة توضيحية",
  },
  date: "2027-06-19T18:00:00+01:00",
  endDate: "2027-06-20T02:00:00+01:00",
  timeZone: "Africa/Casablanca",
  timeZoneLabel: {
    fr: "Heure de Marrakech · UTC+1",
    ar: "توقيت مراكش · UTC+1",
  },
  rsvpDeadline: "2027-06-01T23:59:59+01:00",
  expiresAt: "2027-06-22T23:59:59+01:00",
  maxCompanions: 3,
  whatsappNumber: "212600000000", // Numéro fictif : indicatif international, chiffres uniquement.
  shareUrl: "", // Vide = URL courante, sans paramètres ni fragment.
  music: { src: "", volume: 0.35 }, // Ex. './audio/notre-chanson.mp3', avec les droits nécessaires.
  colors: {
    blush: "#F6DCD1",
    plum: "#412533",
    emerald: "#103F37",
    burgundy: "#802F42",
    ivory: "#F7F2E9",
    beige: "#D9C7B0",
    gold: "#B49A65",
    sage: "#788771",
    brown: "#594737",
  },
  sections: {
    countdown: true,
    story: true,
    schedule: true,
    location: true,
    gifts: true,
    rsvp: true,
    contact: true,
    music: false,
  },
  venue: {
    name: { fr: "Le Jardin des Oliviers", ar: "حديقة الزيتون" },
    address: {
      fr: "Route de l’Ourika, km 12, Marrakech, Maroc",
      ar: "طريق أوريكا، الكيلومتر ١٢، مراكش، المغرب",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Route+de+l%27Ourika+km+12+Marrakech+Maroc",
    note: {
      fr: "Rendez-vous sous les oliviers, à la lumière dorée de Marrakech.",
      ar: "تحت أشجار الزيتون وفي ضوء مراكش الذهبي.",
    },
    dressCode: {
      fr: "Élégance estivale · teintes douces",
      ar: "أناقة صيفية · ألوان هادئة",
    },
  },
  texts: {
    romantic: {
      fr: "Une journée. Une promesse.\nEt vous à nos côtés.",
      ar: "يوم واحد. وعدٌ للعمر.\nوأنتم إلى جانبنا.",
    },
    story: {
      fr: "Il y a des rencontres qui changent une vie. La nôtre est devenue une évidence, puis une belle aventure à deux. Aujourd’hui, nous avons envie d’en écrire la suite, entourés de ceux qui nous sont chers.",
      ar: "هناك لقاءات تغيّر مجرى الحياة. أصبح لقاؤنا يقينًا، ثم رحلة جميلة معًا. واليوم، نتمنّى أن نكتب فصلها الجديد محاطين بمن نحب.",
    },
    storyClosing: {
      fr: "Votre présence sera notre plus beau cadeau.",
      ar: "حضوركم سيكون أجمل هدية لنا.",
    },
    thanks: {
      fr: "Les plus beaux souvenirs\ns’écrivent ensemble.",
      ar: "أجمل الذكريات\nنكتبها معًا.",
    },
    thanksNote: {
      fr: "Merci de faire partie de notre histoire.\nNous avons hâte de célébrer l’amour avec vous.",
      ar: "شكرًا لأنكم جزء من حكايتنا.\nنتطلّع للاحتفال بالحب معكم.",
    },
    celebration: {
      fr: "Le grand jour est arrivé. Célébrons l’amour !",
      ar: "حلّ يومنا المنتظر. لنحتفل بالحب!",
    },
  },
  schedule: [
    {
      time: "18:00",
      title: { fr: "Bienvenue au jardin", ar: "أهلًا بكم في الحديقة" },
      detail: {
        fr: "Accueil & rafraîchissements",
        ar: "استقبال ومشروبات منعشة",
      },
      icon: "sun",
    },
    {
      time: "19:00",
      title: { fr: "Le début de notre toujours", ar: "بداية رحلتنا معًا" },
      detail: { fr: "Entrée des mariés", ar: "دخول العروسين" },
      icon: "heart",
    },
    {
      time: "20:30",
      title: { fr: "À la même table", ar: "حول مائدة واحدة" },
      detail: { fr: "Dîner sous les étoiles", ar: "عشاء تحت النجوم" },
      icon: "glass",
    },
    {
      time: "22:00",
      title: { fr: "La nuit nous appartient", ar: "الليلة لنا" },
      detail: { fr: "Musique & célébration", ar: "موسيقى واحتفال" },
      icon: "music",
    },
    {
      time: "23:30",
      title: { fr: "Une touche de douceur", ar: "لحظة حلوة" },
      detail: { fr: "Le gâteau des mariés", ar: "كعكة الزفاف" },
      icon: "sparkles",
    },
  ],
  gifts: [
    {
      id: "escape",
      name: { fr: "Une parenthèse à deux", ar: "رحلة لشخصين" },
      description: {
        fr: "Un petit coup de pouce pour notre voyage de noces.",
        ar: "مساهمة صغيرة في رحلة شهر العسل.",
      },
      price: { fr: "Participation libre", ar: "مساهمة حسب الرغبة" },
    },
    {
      id: "table",
      name: { fr: "Nos premières tablées", ar: "أولى موائدنا" },
      description: {
        fr: "De belles céramiques pour les moments à partager.",
        ar: "قطع خزفية جميلة للحظات نتشاركها.",
      },
      price: { fr: "Environ 600 MAD", ar: "حوالي ٦٠٠ درهم" },
    },
    {
      id: "garden",
      name: { fr: "Un peu de nature", ar: "لمسة من الطبيعة" },
      description: {
        fr: "Un olivier pour voir grandir notre nouvelle vie.",
        ar: "شجرة زيتون تنمو مع حياتنا الجديدة.",
      },
      price: { fr: "Environ 350 MAD", ar: "حوالي ٣٥٠ درهمًا" },
    },
  ] satisfies Gift[],
} as const;
