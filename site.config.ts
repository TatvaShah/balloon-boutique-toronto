import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Balloon Boutique",
  tagline: "Custom balloon decor, backdrops, gender reveal boxes and personalized helium balloons in Toronto and the GTA.",
  category: "Custom balloon decor",
  schemaType: "LocalBusiness",
  area: "Etobicoke, Toronto, ON",
  siteUrl: "https://balloon-boutique-toronto-ca.vercel.app",

  theme: {
    wordmark: "display",
    preset: "floral-elegant",
    colors: { accent: "#d850a0" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Custom balloon decor in Toronto and the GTA",
    headline: "Balloon backdrops, gender reveals and helium bouquets",
    subhead: "Balloon Boutique creates custom balloon decor for kids' birthdays, baby showers and gender reveals, plus gender reveal boxes, personalized helium balloons and smoke cannons for gender reveals. Serving Toronto and the GTA. DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/balloon.boutique.ca" },
    images: [
      { src: "/images/post-2.jpg", alt: "A construction themed birthday balloon backdrop with an excavator cutout by Balloon Boutique", width: 1925, height: 2288 },
      { src: "/images/post-21.jpg", alt: "A pink and blue gender reveal balloon arch with a white backdrop by Balloon Boutique", width: 2865, height: 3820 },
      { src: "/images/post-3.jpg", alt: "A construction themed birthday balloon garland in mustard, blue and brown by Balloon Boutique", width: 2268, height: 2696 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom balloon decor and backdrops for kids' birthdays",
    "Baby shower and gender reveal balloon decorations",
    "Gender reveal boxes and smoke cannons",
    "Personalized helium balloons and welcome home bouquets",
    "Holiday balloon decor for businesses",
  ],

  about: {
    title: "Welcome to Balloon Boutique",
    body: [
      "Balloon Boutique creates custom balloon decor in Toronto and the GTA: balloon garlands, backdrops and personalized balloon setups for kids' birthdays, half birthdays, baby showers and gender reveals.",
      "We also make gender reveal boxes, helium birthday balloon sets, personalized bubble balloons and holiday balloon decor for businesses. Orders can be placed from abroad for delivery in Toronto. DM to book, and customize your own design.",
    ],
    image: { src: "/images/post-8.jpg", alt: "A neutral balloon garland with teddy bears for a baby shower by Balloon Boutique", width: 3072, height: 4096 },
  },

  menu: {
    label: "Services",
    title: "Balloon decor and gifts",
    variant: "list",
    showPrices: true,
    priceNote: "DM to book. Customize your own design.",
    groups: [
      {
        title: "Decor and backdrops",
        items: [
          { name: "Birthday balloon backdrops", description: "Custom balloon backdrops with themed cutouts for kids' birthdays and half birthdays." },
          { name: "Baby shower and gender reveal decor", description: "Balloon garlands, backdrops and personalized balloon setups." },
          { name: "Holiday balloon decor for businesses", description: "Festive balloon decor for storefronts, salons, offices and restaurants." },
        ],
      },
      {
        title: "Boxes, balloons and bouquets",
        items: [
          { name: "Gender reveal box", description: "Open the lid and watch 40 small or 11 large balloons float up. Customize with bows, prints or your personal message. 70 x 70 cm. Order at least 48 hours in advance.", price: "$250" },
          { name: "Helium birthday balloon sets", description: "Number balloons, a giant personalized balloon with custom text and a matching balloon bouquet." },
          { name: "Personalized bubble balloons and welcome home bouquets", description: "Personalized bubble balloons and helium bouquets for hospital discharge and welcome home celebrations." },
          { name: "Smoke cannons for gender reveals", description: "Smoke cannons for gender reveals." },
        ],
      },
    ],
    footnote: "Serving Toronto and the GTA. DM to book.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-2.jpg", width: 1925, height: 2288, alt: "A construction themed birthday balloon backdrop with an excavator cutout by Balloon Boutique", caption: "Construction birthday backdrop", href: "https://www.instagram.com/p/DgoKgeDGix7/" },
      { src: "/images/post-3.jpg", width: 2268, height: 2696, alt: "A construction themed birthday balloon garland in mustard, blue and brown by Balloon Boutique", caption: "Construction balloon garland", href: "https://www.instagram.com/p/DgoKgeDGix7/" },
      { src: "/images/post-8.jpg", width: 3072, height: 4096, alt: "A neutral balloon garland with teddy bears for a baby shower by Balloon Boutique", caption: "Baby shower balloons", href: "https://www.instagram.com/p/DgYxs1bGp6s/" },
      { src: "/images/post-21.jpg", width: 2865, height: 3820, alt: "A pink and blue gender reveal balloon arch with a white backdrop by Balloon Boutique", caption: "Gender reveal backdrop", href: "https://www.instagram.com/p/DgAQAqBJaz6/" },
      { src: "/images/post-17.jpg", width: 720, height: 1280, alt: "A gender reveal box with pink and grey balloons by Balloon Boutique", caption: "Gender reveal box", href: "https://www.instagram.com/p/DgJEW1rStbN/" },
      { src: "/images/post-18.jpg", width: 3283, height: 4096, alt: "A personalized helium balloon bouquet with gold and cream heart balloons by Balloon Boutique", caption: "Welcome home bouquet", href: "https://www.instagram.com/p/DgIBauZF6dj/" },
      { src: "/images/post-15.jpg", width: 1155, height: 1478, alt: "A red and green Christmas balloon arch for a business by Balloon Boutique", caption: "Holiday decor for businesses", href: "https://www.instagram.com/p/DgLdmfJGlGK/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "balloon.boutique.ca",
    embeds: ["https://www.instagram.com/p/DgoKgeDGix7/", "https://www.instagram.com/p/DgAQAqBJaz6/", "https://www.instagram.com/p/DgYxs1bGp6s/"],
  },

  order: {
    label: "How to book",
    title: "Book your balloon decor",
    intro: "DM to book, with your date, the occasion and the colours or theme you have in mind. Customize your own design. Orders are accepted from abroad for delivery in Toronto.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Balloon Boutique! I would like to book balloon decor.\nDate:\nOccasion:\nColours or theme:\nDelivery address in Toronto or the GTA:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/balloon.boutique.ca" },
    ],
    note: "Etobicoke, Toronto, serving the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM to book, with your date, the occasion and your colours or theme." },
    { q: "What is in a gender reveal box?", a: "A 70 x 70 cm box that releases 40 small or 11 large balloons when the lid opens. Customize it with bows, prints or your personal message. It is $250, and orders need at least 48 hours in advance." },
    { q: "Can I order from outside Canada?", a: "Yes. Orders are accepted from abroad for delivery in Toronto." },
    { q: "Where do you serve?", a: "Toronto and the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Etobicoke, Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/balloon.boutique.ca/" },
    ],
  },

  seo: {
    title: "Balloon Boutique | Custom balloon decor in Toronto and the GTA",
    description: "Custom balloon decor, birthday and baby shower backdrops, gender reveal boxes, personalized helium balloons and smoke cannons in Toronto and the GTA. DM to book.",
    keywords: ["Balloon Boutique Toronto", "balloon decor Toronto", "gender reveal box Toronto", "helium balloons Etobicoke"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
