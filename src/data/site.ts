export const siteConfig = {
  name: "Love April Weddings",
  tagline: "A Season of Beautiful Beginnings",
  description:
    "Bespoke wedding planning and management for couples seeking exclusivity, emotional storytelling, and timeless celebrations.",
  url: "https://loveaprilweddings.com",
  draftMode: true,
  contact: {
    phone: "+91 7259750044",
    phoneHref: "tel:+917259750044",
    email: "panjuryvs95@gmail.com",
    emailHref: "mailto:panjuryvs95@gmail.com",
    whatsappNumber: "917259750044",
    whatsappHref: "https://wa.me/917259750044",
  },
  founder: {
    name: "Panjury V Shankar",
    teamNote:
      "Love April Weddings works with a small core team of two and brings in selected professionals for larger celebrations, allowing each wedding to receive dedicated attention.",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Weddings & Gallery", href: "/gallery" },
    { label: "Destinations", href: "/destinations" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
