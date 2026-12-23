export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceSubCategory {
  name: string;
  items: string[];
}

export interface ServiceChapter {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  categories: ServiceSubCategory[];
}

// 6-item editorial index for the 100svh Homepage "The Experiences" section
export const services: ServiceItem[] = [
  {
    id: "pre-wedding",
    title: "Pre-Wedding Services",
    subtitle: "Events, Styling, Stationery & Logistics",
    description:
      "Engagement, Mehendi, Haldi, and welcome events—paired with pre-wedding shoots, bridal styling, invitations, venue selection, and guest logistics.",
    highlights: [
      "Engagement, Mehendi, Haldi & Welcome events",
      "Wedding concept, mood boards & budget planning",
      "Invitations, save the dates & venue logistics",
    ],
    image: "/images/gallery/mehendi-pastel-celebration.jpg",
    imageAlt: "Sunlit Indian mehendi celebration with pastel drapery and marigolds",
  },
  {
    id: "wedding-planning-execution",
    title: "Planning & Execution",
    subtitle: "End-to-End Coordination",
    description:
      "End-to-end planning, timeline & coordination, and vendor management—ensuring every ritual and transition unfolds effortlessly.",
    highlights: [
      "End-to-end planning",
      "Timeline & coordination",
      "Vendor management",
    ],
    image: "/images/services/planning-atelier-desk.jpg",
    imageAlt: "Wedding planning atelier with floral samples, silk swatches, and stationery",
  },
  {
    id: "decor-styling",
    title: "Décor & Styling",
    subtitle: "Floral, Mandap & Tablescapes",
    description:
      "Floral décor, mandap & stage design, tablescapes & seating, and lighting & ambiance crafted for timeless visual harmony.",
    highlights: [
      "Floral décor & mandap design",
      "Tablescapes & seating",
      "Lighting & ambiance",
    ],
    image: "/images/services/floral-installation.jpg",
    imageAlt: "Ivory rose and jasmine floral installation with draped cream fabric",
  },
  {
    id: "ceremony-events",
    title: "Ceremony, Catering & Entertainment",
    subtitle: "Baraat, Music, F&B & Guest Experience",
    description:
      "Baraat & entries, wedding ceremony, music & DJs, choreography, hosts & performers, menu planning, and food styling.",
    highlights: [
      "Baraat & entries, wedding ceremony & guest experience",
      "Music & DJs, choreography, hosts & performers",
      "Menu planning & food styling",
    ],
    image: "/images/gallery/traditional-mandap-ceremony.jpg",
    imageAlt: "Authentic Indian wedding ceremony under a decorated mandap",
  },
  {
    id: "photography-videography",
    title: "Photography & Videography",
    subtitle: "Coverage, Films & Highlights",
    description:
      "Documentary wedding coverage, films & highlights that preserve the emotion, movement, and quiet details of your celebration.",
    highlights: [
      "Wedding coverage",
      "Films & highlights",
      "Pre-wedding shoots & bridal styling",
    ],
    image: "/images/editorial/couple-courtyard-moment.jpg",
    imageAlt: "Indian bride and groom sharing a candid moment in a sunlit courtyard",
  },
  {
    id: "post-wedding",
    title: "Post-Wedding Services",
    subtitle: "Reception, Gifting & Memories",
    description:
      "Reception and after-party celebrations, thank you cards, wedding favours, trousseau packaging, album design, and film edits.",
    highlights: [
      "Reception & after-party",
      "Thank you cards, wedding favours & trousseau packaging",
      "Album design & film edits",
    ],
    image: "/images/editorial/grand-reception-chandeliers.jpg",
    imageAlt: "Candlelit wedding reception with crystal chandeliers and deep wine florals",
  },
];

// Complete 3-chapter breakdown for /services
export const serviceChapters: ServiceChapter[] = [
  {
    id: "pre-wedding",
    title: "Pre-Wedding Services",
    subtitle: "Chapter I — The Prelude",
    description:
      "From the earliest mood boards and stationery to Mehendi, Haldi, and guest arrivals, we shape every detail leading up to the wedding.",
    image: "/images/gallery/mehendi-pastel-celebration.jpg",
    imageAlt: "Sunlit Indian mehendi celebration with pastel drapery and marigolds",
    categories: [
      {
        name: "Events",
        items: ["Engagement", "Mehendi", "Haldi", "Welcome events"],
      },
      {
        name: "Photography & Styling",
        items: ["Pre-wedding shoots", "Bridal styling"],
      },
      {
        name: "Planning & Concept",
        items: [
          "Wedding concept & mood boards",
          "Budget planning",
          "Vendor coordination",
        ],
      },
      {
        name: "Invitations & Stationery",
        items: [
          "Invitation design",
          "Save the dates",
          "RSVP & itinerary cards",
          "Wedding monograms",
        ],
      },
      {
        name: "Venue & Logistics",
        items: [
          "Venue selection",
          "Guest management",
          "Travel & stay coordination",
        ],
      },
    ],
  },
  {
    id: "wedding",
    title: "Wedding Services",
    subtitle: "Chapter II — The Celebration",
    description:
      "Complete on-site orchestration across décor, ceremony, catering, entertainment, and documentary coverage.",
    image: "/images/services/floral-installation.jpg",
    imageAlt: "Ivory rose and jasmine floral installation with draped cream fabric",
    categories: [
      {
        name: "Planning & Execution",
        items: [
          "End-to-end planning",
          "Timeline & coordination",
          "Vendor management",
        ],
      },
      {
        name: "Décor & Styling",
        items: [
          "Floral décor",
          "Mandap & stage design",
          "Tablescapes & seating",
          "Lighting & ambiance",
        ],
      },
      {
        name: "Ceremony & Events",
        items: ["Baraat & entries", "Wedding ceremony", "Guest experience"],
      },
      {
        name: "Photography & Videography",
        items: ["Wedding coverage", "Films & highlights"],
      },
      {
        name: "Entertainment",
        items: ["Music & DJs", "Choreography", "Hosts & performers"],
      },
      {
        name: "Catering & F&B",
        items: ["Menu planning", "Food styling"],
      },
    ],
  },
  {
    id: "post-wedding",
    title: "Post-Wedding Services",
    subtitle: "Chapter III — The Keepsakes",
    description:
      "Thoughtful receptions, bespoke gifting, and curated albums and film edits that preserve your celebration for years to come.",
    image: "/images/editorial/grand-reception-chandeliers.jpg",
    imageAlt: "Candlelit wedding reception with crystal chandeliers and deep wine florals",
    categories: [
      {
        name: "Events",
        items: ["Reception", "After-party"],
      },
      {
        name: "Gifting & Details",
        items: ["Thank you cards", "Wedding favours", "Trousseau packaging"],
      },
      {
        name: "Memories",
        items: ["Album design", "Film edits"],
      },
    ],
  },
];

export const planningProcess = [
  {
    stage: "The Conversation",
    description:
      "Understanding your story, your vision and what matters most to you.",
  },
  {
    stage: "The Vision",
    description:
      "Translating your ideas into a thoughtful creative direction.",
  },
  {
    stage: "The Details",
    description:
      "Coordinating the elements that bring your celebration together.",
  },
  {
    stage: "The Celebration",
    description:
      "Bringing the experience to life while you enjoy your special moments.",
  },
] as const;
