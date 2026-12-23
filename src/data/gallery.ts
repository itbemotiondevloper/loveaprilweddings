export type GalleryCategory =
  | "All"
  | "Ceremonies"
  | "Décor"
  | "Couples"
  | "Celebrations"
  | "Destination Inspiration";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "landscape" | "portrait" | "wide";
  image: string;
  alt: string;
  caption: string;
  isConceptImagery: true;
}

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Ceremonies",
  "Décor",
  "Couples",
  "Celebrations",
  "Destination Inspiration",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "palace-courtyard-mandap",
    title: "Sandstone Courtyard Mandap",
    category: "Destination Inspiration",
    aspect: "wide",
    image: "/images/hero/palace-courtyard-hero.jpg",
    alt: "Luxury Indian destination wedding at a Rajasthan heritage palace with ivory floral mandap",
    caption: "Concept imagery — Golden-hour ceremony in a heritage palace courtyard",
    isConceptImagery: true,
  },
  {
    id: "bridal-arch-portrait",
    title: "Ivory Couture & Heritage Arch",
    category: "Couples",
    aspect: "portrait",
    image: "/images/editorial/bridal-lehenga-arch.jpg",
    alt: "Indian bride wearing an intricately embroidered ivory lehenga beside a heritage arch",
    caption: "Concept imagery — Bridal editorial in warm directional sunlight",
    isConceptImagery: true,
  },
  {
    id: "floral-jasmine-installation",
    title: "Ivory Rose & Jasmine Study",
    category: "Décor",
    aspect: "portrait",
    image: "/images/services/floral-installation.jpg",
    alt: "Close-up of an ivory rose and jasmine floral installation with draped cream fabric",
    caption: "Concept imagery — Sculptural botanical installation",
    isConceptImagery: true,
  },
  {
    id: "sacred-mandap-ritual",
    title: "The Sacred Fire",
    category: "Ceremonies",
    aspect: "landscape",
    image: "/images/gallery/traditional-mandap-ceremony.jpg",
    alt: "Authentic Indian wedding ceremony under a decorated mandap with family gathered",
    caption: "Concept imagery — Traditional ceremony surrounded by family",
    isConceptImagery: true,
  },
  {
    id: "candlelit-tablescape",
    title: "Candlelight & Champagne Linen",
    category: "Décor",
    aspect: "portrait",
    image: "/images/gallery/candlelight-tablescape.jpg",
    alt: "Luxury wedding tablescape with tapered candles, ivory florals, and champagne linen",
    caption: "Concept imagery — Evening dining tablescape",
    isConceptImagery: true,
  },
  {
    id: "couple-courtyard-moment",
    title: "Quiet Moments in the Courtyard",
    category: "Couples",
    aspect: "portrait",
    image: "/images/editorial/couple-courtyard-moment.jpg",
    alt: "Indian bride and groom sharing an intimate moment in a sunlit palace courtyard",
    caption: "Concept imagery — Candid couple portrait",
    isConceptImagery: true,
  },
  {
    id: "mehendi-afternoon",
    title: "Pastel Drapery & Marigolds",
    category: "Celebrations",
    aspect: "landscape",
    image: "/images/gallery/mehendi-pastel-celebration.jpg",
    alt: "Indian mehendi celebration with pastel drapery and marigold floral accents",
    caption: "Concept imagery — Sunlit mehendi celebration",
    isConceptImagery: true,
  },
  {
    id: "evening-sangeet",
    title: "Architectural Sangeet",
    category: "Celebrations",
    aspect: "wide",
    image: "/images/gallery/evening-sangeet-stage.jpg",
    alt: "Indian sangeet celebration in a grand venue with warm architectural lighting",
    caption: "Concept imagery — Evening sangeet & musical celebration",
    isConceptImagery: true,
  },
  {
    id: "bridal-embroidery-macro",
    title: "Heirloom Craftsmanship",
    category: "Décor",
    aspect: "portrait",
    image: "/images/details/bridal-embroidery-macro.jpg",
    alt: "Macro photograph of embroidered ivory bridal fabric and heirloom jewellery",
    caption: "Concept imagery — Textile and heirloom detail",
    isConceptImagery: true,
  },
  {
    id: "beach-sunset-vows",
    title: "Coastal Horizon Ceremony",
    category: "Destination Inspiration",
    aspect: "wide",
    image: "/images/destinations/beach-sunset-ceremony.jpg",
    alt: "Beachside wedding ceremony at sunset with ivory fabrics and ocean horizon",
    caption: "Concept imagery — Beachside destination celebration",
    isConceptImagery: true,
  },
  {
    id: "garden-estate-daylight",
    title: "Open-Air Garden Estate",
    category: "Destination Inspiration",
    aspect: "landscape",
    image: "/images/destinations/garden-estate-wedding.jpg",
    alt: "Open-air garden wedding with white florals and lush greenery",
    caption: "Concept imagery — Garden estate ceremony",
    isConceptImagery: true,
  },
  {
    id: "mountain-retreat-vows",
    title: "Misty Mountain Estate",
    category: "Destination Inspiration",
    aspect: "landscape",
    image: "/images/destinations/mountain-estate-ceremony.jpg",
    alt: "Luxury wedding ceremony on a mountain estate with minimal ivory décor",
    caption: "Concept imagery — Mountain retreat celebration",
    isConceptImagery: true,
  },
];
