export interface DestinationInspiration {
  id: string;
  title: string;
  atmosphere: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const destinationInspirations: DestinationInspiration[] = [
  {
    id: "heritage-palaces",
    title: "Heritage Palaces",
    atmosphere: "Sandstone Courtyards & Royal Architecture",
    description:
      "Timeless courtyards, carved arches, and golden-hour terraces that lend natural grandeur to multi-day celebrations.",
    image: "/images/hero/palace-courtyard-hero.jpg",
    imageAlt: "Rajasthan heritage palace courtyard transformed for a luxury wedding ceremony",
  },
  {
    id: "beachside-celebrations",
    title: "Beachside Celebrations",
    atmosphere: "Ocean Horizons & Sunset Vows",
    description:
      "Soft coastal light, flowing ivory textiles, and the quiet rhythm of the sea framing an unforgettable evening.",
    image: "/images/destinations/beach-sunset-ceremony.jpg",
    imageAlt: "Beachside wedding ceremony at sunset with ivory fabrics and ocean horizon",
  },
  {
    id: "garden-estates",
    title: "Garden Estates",
    atmosphere: "Open-Air Lawns & Botanical Calm",
    description:
      "Lush greenery, dappled afternoon sunlight, and understated floral architecture for an unhurried outdoor gathering.",
    image: "/images/destinations/garden-estate-wedding.jpg",
    imageAlt: "Open-air garden estate wedding with white florals and lush greenery",
  },
  {
    id: "mountain-retreats",
    title: "Mountain Retreats",
    atmosphere: "Misty Ridges & Intimate Serenity",
    description:
      "Elevated landscapes and crisp mountain air paired with warm, minimal ivory styling and intimate hospitality.",
    image: "/images/destinations/mountain-estate-ceremony.jpg",
    imageAlt: "Luxury wedding ceremony on a misty mountain estate",
  },
];
