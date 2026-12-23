export interface ExperienceCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const signatureExperiences: ExperienceCategory[] = [
  {
    id: "intimate-weddings",
    title: "Intimate Weddings",
    subtitle: "Quietly Personal, Deeply Felt",
    description:
      "Gatherings shaped around closeness and unhurried conversation—where every guest, table setting, and candlelit moment feels intentional.",
    image: "/images/gallery/candlelight-tablescape.jpg",
    imageAlt: "Intimate candlelit wedding tablescape with ivory florals and champagne linen",
  },
  {
    id: "grand-celebrations",
    title: "Grand Celebrations",
    subtitle: "Architectural Scale, Effortless Grace",
    description:
      "Multi-day festivities orchestrated across heritage courtyards and grand reception halls, balancing spectacle with refined editorial restraint.",
    image: "/images/editorial/grand-reception-chandeliers.jpg",
    imageAlt: "Grand wedding reception with crystal chandeliers and candlelit dining tables",
  },
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    subtitle: "Rooted in Place & Atmosphere",
    description:
      "Celebrations composed in harmony with their surroundings—from sandstone palaces and coastal horizons to private estates.",
    image: "/images/destinations/beach-sunset-ceremony.jpg",
    imageAlt: "Refined beachside wedding ceremony at sunset with ivory draped fabrics",
  },
  {
    id: "traditional-ceremonies",
    title: "Traditional Ceremonies",
    subtitle: "Sacred Rituals, Timeless Reverence",
    description:
      "Honouring cultural richness and family heritage with authentic ceremonial direction, natural garlands, and heartfelt warmth.",
    image: "/images/gallery/traditional-mandap-ceremony.jpg",
    imageAlt: "Authentic Indian wedding ceremony under an exquisitely decorated mandap",
  },
];
