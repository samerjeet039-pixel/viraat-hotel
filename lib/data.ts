import { BRAND } from "./constants";
import type {
  EventPackage,
  GalleryItem,
  PoolPackage,
  PoolTimeSlot,
  Room,
  SiteSettings,
} from "./types";

/**
 * Pure static frontend content for VIRAAT HOTEL & RESTAURANT.
 * ZERO database connection, ZERO backend API, ZERO fabricated pricing/counts/ratings.
 * To update property details, tariffs, official photos, or timings, edit this file directly.
 */

export const SITE_SETTINGS: SiteSettings = {
  id: "default",
  brandName: BRAND.name,
  tagline: "Where Royal Hospitality Meets Timeless Celebrations.",
  address: BRAND.address,
  landmark: BRAND.landmark,
  city: BRAND.city,
  state: BRAND.state,
  country: BRAND.country,
  phonePrimary: "+91 9935209000",
  phoneSecondary: "+91 9140737517",
  phoneTertiary: "+91 7652056454",
  whatsappNumber: "+91 9935209000",
  email: null,
  mapsLinkUrl: BRAND.mapsLinkUrl,
  mapsEmbedUrl: BRAND.mapsEmbedUrl,
  heroHeadline: "Where Royal Hospitality Meets Timeless Celebrations.",
  heroSubheadline:
    "Experience exceptional stays, unforgettable celebrations, and luxurious moments at VIRAAT HOTEL & RESTAURANT.",
  heroImageUrl: "/images/hero-palace.jpg",
  aboutHeadline: "A Sanctuary of Royal Warmth on GT Road, Fatehpur",
  aboutDescription:
    "Located at GT Road, Chitaura, near the Medical College in Fatehpur, Uttar Pradesh, VIRAAT HOTEL & RESTAURANT brings together gracious Indian hospitality, serene resort leisure, comfortable stays, and memorable spaces for weddings, engagements, and private celebrations. Connect directly with our desk via WhatsApp or phone for immediate assistance.",
  aboutVision:
    "To offer families, travellers, and celebration hosts in Fatehpur a distinguished setting defined by attentiveness, elegance, comfort, and seamless hospitality.",
  resortHeadline: "Unhurried Moments Amid Serene Grounds",
  resortDescription:
    "Designed for restful stays, refreshing swimming pool leisure, and joyful family gatherings, VIRAAT HOTEL & RESTAURANT welcomes guests with calm spaces and warm service. Reach out on WhatsApp for tailored visit and booking details.",
  resortHighlights: [
    "Convenient GT Road, Chitaura access near Medical College, Fatehpur",
    "Curated accommodation categories for travellers and families",
    "Dedicated swimming pool reservation experience",
    "Versatile settings for weddings, engagements, and private functions",
    "Weekend, birthday, and family celebration hosting",
    "Direct personal booking assistance via WhatsApp and phone",
  ],
  poolOverview:
    "Unwind with dedicated swimming pool sessions at VIRAAT HOTEL & RESTAURANT. Official pool timings, guest capacities, verified poolside facilities, and seasonal package tariffs are confirmed directly by our hotel desk on WhatsApp.",
  poolFacilities: [
    "Dedicated morning, afternoon, and evening session reservations",
    "Family-friendly & private group session bookings",
    "Personal poolside assistance confirmed directly with front desk",
  ],
  poolPolicies: [
    "All pool reservations sent via WhatsApp are confirmed directly by the VIRAAT front desk.",
    "Official slot timings, swimwear requirements, and entry charges are shared at confirmation.",
    "Children must be accompanied and supervised by an adult at all times.",
    "Please arrive ahead of your confirmed session slot with your booking reference.",
  ],
  poolGuidelines: [
    "Follow all posted safety instructions and staff guidance around the pool deck.",
    "Shower before entering the swimming pool area.",
    "Glassware and hazardous items are not permitted near the pool.",
    "Management reserves the right to reschedule sessions during adverse weather or maintenance.",
  ],
  customLogoUrl: null,
  socialInstagram: null,
  socialFacebook: null,
  socialYoutube: null,
};

export const ROOMS_DATA: Room[] = [
  {
    id: 1,
    slug: "deluxe-room",
    name: "Deluxe Room",
    category: "Deluxe",
    shortDescription:
      "Thoughtfully designed guest room category balancing serene comfort and refined Indian warmth. Contact our desk on WhatsApp for exact availability and tariff.",
    description:
      "An inviting accommodation category crafted for solo travellers, couples, and short business or family stays in Fatehpur. Send your preferred dates directly on WhatsApp so our front desk can share verified availability, in-room specifications, and the best applicable nightly tariff.",
    bedInfo: "King / Twin Bed (On Request)",
    maxAdults: 2,
    maxChildren: 1,
    maxOccupancy: 3,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Direct WhatsApp & front-desk reservation assistance",
      "Housekeeping support (per hotel policy)",
      "Verified in-room amenities confirmed at booking",
    ],
    images: ["/images/suite-deluxe.jpg", "/images/dining-ambiance.jpg"],
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "royal-executive-suite",
    name: "Royal Executive Suite",
    category: "Suite",
    shortDescription:
      "Elevated suite category envisioned for distinguished stays, wedding hosts, and special occasions. Message us on WhatsApp for direct rate confirmation.",
    description:
      "Designed to reflect VIRAAT's signature burgundy, ivory, and champagne-gold aesthetic for memorable stays and bridal or VIP hosting. Share your dates on WhatsApp to confirm suite availability, specifications, and official nightly tariff directly with our team.",
    bedInfo: "King Bed (On Request)",
    maxAdults: 2,
    maxChildren: 2,
    maxOccupancy: 4,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Priority concierge & event desk coordination",
      "Dedicated hospitality enquiry support",
      "Verified suite amenities confirmed at booking",
    ],
    images: ["/images/suite-royal.jpg", "/images/hero-palace.jpg"],
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "family-grand-suite",
    name: "Family Grand Suite",
    category: "Family Suite",
    shortDescription:
      "Spacious suite category suited for families visiting Fatehpur for weddings, celebrations, and leisure getaways. Direct booking via WhatsApp.",
    description:
      "Created for travelling families and celebration groups seeking comfort and togetherness at VIRAAT HOTEL & RESTAURANT. Send your preferred stay dates and guest count on WhatsApp for prompt confirmation and official pricing from our front desk.",
    bedInfo: "Family Bedding (On Request)",
    maxAdults: 4,
    maxChildren: 2,
    maxOccupancy: 6,
    roomSize: "Confirmed on Enquiry",
    pricePerNight: null,
    totalUnits: null,
    isActive: true,
    isAvailable: true,
    isPlaceholderVisual: true,
    facilities: [
      "Ideal for wedding & family gathering stays",
      "Direct phone & WhatsApp reservation support",
      "Verified family suite amenities confirmed at booking",
    ],
    images: ["/images/suite-family.jpg", "/images/resort-grounds.jpg"],
    sortOrder: 3,
  },
];

export const POOL_TIME_SLOTS: PoolTimeSlot[] = [
  {
    id: 1,
    label: "Morning Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Morning Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official morning slot timing & capacity confirmed directly by our front desk.",
    sortOrder: 1,
  },
  {
    id: 2,
    label: "Afternoon Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Afternoon Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official afternoon slot timing & capacity confirmed directly by our front desk.",
    sortOrder: 2,
  },
  {
    id: 3,
    label: "Evening Session",
    startTime: "Confirmed on WhatsApp",
    endTime: "Evening Slot",
    maxCapacity: null,
    isConfigured: false,
    isActive: true,
    notes: "Official evening slot timing & capacity confirmed directly by our front desk.",
    sortOrder: 3,
  },
];

export const POOL_PACKAGES: PoolPackage[] = [
  {
    id: 1,
    name: "Individual / Standard Session",
    description:
      "Single-session swimming pool entry request. Exact duration, inclusions, and entry tariff are confirmed directly by VIRAAT management.",
    durationLabel: "Per Session Slot",
    price: null,
    maxGuests: null,
    inclusions: ["Direct confirmation of slot timing & inclusions via WhatsApp"],
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Family & Group Pool Booking",
    description:
      "Coordinated swimming pool reservation for families and small groups. Guest limits and applicable rates are confirmed by the hotel.",
    durationLabel: "Per Session Slot",
    price: null,
    maxGuests: null,
    inclusions: ["Group slot coordination directly with our front desk"],
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Private Celebration Pool Session",
    description:
      "Enquire for exclusive poolside bookings for birthdays, weekend get-togethers, or private family occasions.",
    durationLabel: "Custom Duration (Confirmed by Hotel)",
    price: null,
    maxGuests: null,
    inclusions: ["Custom arrangements finalized directly with hotel management"],
    isActive: true,
    sortOrder: 3,
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 1,
    slug: "royal-wedding-ceremonies",
    name: "Wedding Ceremonies",
    category: "wedding",
    shortDescription:
      "Timeless settings and bespoke hospitality coordination for grand Indian weddings, varmala evenings, and receptions.",
    description:
      "Celebrate your union with warmth, grace, and attentive planning at VIRAAT HOTEL & RESTAURANT in Fatehpur. Every wedding enquiry is handled personally by our events desk via WhatsApp and phone to finalize venue layout, guest capacity, decor partners, accommodation blocks, and tailored tariffs.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Personalised wedding consultation with management",
      "Coordinated guest accommodation requests",
      "Custom venue & ceremony layout discussion",
    ],
    imageUrl: "/images/wedding-lawn.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "engagement-ceremonies",
    name: "Engagement Ceremonies",
    category: "engagement",
    shortDescription:
      "Refined indoor and outdoor celebration spaces tailored for ring ceremonies, sagan, and family blessings.",
    description:
      "Mark the beginning of a new chapter in an atmosphere of royal elegance. Share your preferred date and guest count on WhatsApp to receive venue availability and bespoke engagement package options directly from our team.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Dedicated ring ceremony & stage planning assistance",
      "Flexible indoor/outdoor seating discussions",
      "Direct WhatsApp & front-desk coordination",
    ],
    imageUrl: "/images/banquet-hall.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "marriage-anniversaries",
    name: "Marriage Anniversaries",
    category: "anniversary",
    shortDescription:
      "Intimate milestone dinners and grand silver or golden jubilee gatherings hosted with heartfelt warmth.",
    description:
      "Honour cherished years together with an unforgettable anniversary gathering for close friends and extended family. Exact setup options and package pricing are customized to your celebration.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Intimate family dinners or large milestone receptions",
      "Tailored seating & decor guidance",
      "Optional overnight suite requests",
    ],
    imageUrl: "/images/banquet-hall.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 4,
    slug: "birthday-celebrations",
    name: "Birthday Celebrations",
    category: "birthday",
    shortDescription:
      "Joyful birthday gatherings for children, milestone birthdays, and evening celebrations with loved ones.",
    description:
      "From vibrant family birthday evenings to refined milestone soirées, send your birthday reservation request on WhatsApp and our team will share available spaces and official package details.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Customisable celebration setups",
      "Evening & daytime event enquiry support",
      "Option to pair with group stay enquiries",
    ],
    imageUrl: "/images/celebration-party.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 5,
    slug: "weekend-parties",
    name: "Weekend Parties",
    category: "weekend_party",
    shortDescription:
      "Elevated twilight get-togethers, friend reunions, and relaxed weekend celebrations in a distinguished setting.",
    description:
      "Host a memorable weekend gathering at VIRAAT HOTEL & RESTAURANT. Enquire on WhatsApp with your preferred date and group size so our management can confirm slot availability and tailored packages.",
    venueArea: "Resort & Lounge areas",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Evening lounge & poolside-adjacent enquiries",
      "Dedicated group reservation coordinator",
      "Tailored celebration options via WhatsApp",
    ],
    imageUrl: "/images/celebration-party.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 6,
    slug: "private-celebrations",
    name: "Private Celebrations",
    category: "private_party",
    shortDescription:
      "Discreet, comfortable spaces designed for private dinners, alumni reunions, and intimate occasions.",
    description:
      "Whether celebrating a personal achievement or hosting close guests, our team arranges private event bookings based on your date, guest count, and specific preferences.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Private gathering consultation",
      "Flexible seating preferences",
      "Attentive hospitality staff",
    ],
    imageUrl: "/images/dining-ambiance.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 7,
    slug: "family-functions",
    name: "Family Functions",
    category: "family_function",
    shortDescription:
      "Gracious hosting for traditional family ceremonies, festive gatherings, and multi-generational reunions.",
    description:
      "Bring generations together at VIRAAT HOTEL & RESTAURANT on GT Road, Fatehpur. Contact our team on WhatsApp to plan comfortable spaces for rituals, blessings, and family meals.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Welcoming hospitality for elders and children",
      "Easy highway access near Medical College, Fatehpur",
      "Tailored event planning support",
    ],
    imageUrl: "/images/resort-grounds.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 8,
    slug: "special-events",
    name: "Special Events",
    category: "special_event",
    shortDescription:
      "Corporate meetings, farewell dinners, felicitation ceremonies, and bespoke community gatherings.",
    description:
      "Share the details of your upcoming special event directly on WhatsApp and our management will provide verified availability, venue options, and formal quotations.",
    venueArea: "Confirmed on enquiry",
    capacityLabel: "Confirmed on enquiry",
    price: null,
    highlights: [
      "Formal seating & event coordination",
      "Custom event itinerary assistance",
      "Direct management response",
    ],
    imageUrl: "/images/hero-palace.jpg",
    isPlaceholderVisual: true,
    isActive: true,
    sortOrder: 8,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Grand Twilight Facade",
    caption: "Illustrative architectural visual — replaceable with actual VIRAAT exterior photograph.",
    category: "exterior",
    mediaType: "image",
    mediaUrl: "/images/hero-palace.jpg",
    thumbnailUrl: "/images/hero-palace.jpg",
    altText: "Illustrative royal Indian luxury hotel exterior at twilight",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Royal Suite Concept",
    caption: "Illustrative hospitality interior — replaceable with real VIRAAT suite photography.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-royal.jpg",
    thumbnailUrl: "/images/suite-royal.jpg",
    altText: "Illustrative luxury royal suite interior with burgundy and warm ivory palette",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: 3,
    title: "Deluxe Room Concept",
    caption: "Illustrative hospitality interior — replaceable with actual VIRAAT room photo.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-deluxe.jpg",
    thumbnailUrl: "/images/suite-deluxe.jpg",
    altText: "Illustrative deluxe hotel room with cream paneling and warm brass lighting",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 3,
  },
  {
    id: 4,
    title: "Family Grand Suite Concept",
    caption: "Illustrative spacious suite lounge — replaceable with verified property photo.",
    category: "rooms",
    mediaType: "image",
    mediaUrl: "/images/suite-family.jpg",
    thumbnailUrl: "/images/suite-family.jpg",
    altText: "Illustrative family suite interior overlooking lush garden",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 4,
  },
  {
    id: 5,
    title: "Golden Hour Swimming Pool",
    caption: "Illustrative resort swimming pool visual — replaceable with real VIRAAT pool photograph.",
    category: "pool",
    mediaType: "image",
    mediaUrl: "/images/pool-resort.jpg",
    thumbnailUrl: "/images/pool-resort.jpg",
    altText: "Illustrative luxury resort swimming pool at golden hour",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 5,
  },
  {
    id: 6,
    title: "Serene Resort Gardens",
    caption: "Illustrative courtyard lawn & pavilion — replaceable with actual resort area photography.",
    category: "resort",
    mediaType: "image",
    mediaUrl: "/images/resort-grounds.jpg",
    thumbnailUrl: "/images/resort-grounds.jpg",
    altText: "Illustrative manicured resort garden courtyard at sunset",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 6,
  },
  {
    id: 7,
    title: "Royal Wedding Mandap",
    caption: "Illustrative outdoor wedding setup — replaceable with real VIRAAT wedding photographs.",
    category: "weddings",
    mediaType: "image",
    mediaUrl: "/images/wedding-lawn.jpg",
    thumbnailUrl: "/images/wedding-lawn.jpg",
    altText: "Illustrative outdoor royal Indian wedding lawn illuminated at dusk",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 7,
  },
  {
    id: 8,
    title: "Grand Engagement Banquet",
    caption: "Illustrative banquet styling — replaceable with actual engagement hall photography.",
    category: "engagement",
    mediaType: "image",
    mediaUrl: "/images/banquet-hall.jpg",
    thumbnailUrl: "/images/banquet-hall.jpg",
    altText: "Illustrative luxury banquet hall prepared for engagement ceremony",
    isPlaceholderVisual: true,
    isFeatured: true,
    sortOrder: 8,
  },
  {
    id: 9,
    title: "Birthday & Evening Lounge",
    caption: "Illustrative party lounge setup — replaceable with actual birthday party photos.",
    category: "birthday",
    mediaType: "image",
    mediaUrl: "/images/celebration-party.jpg",
    thumbnailUrl: "/images/celebration-party.jpg",
    altText: "Illustrative evening birthday celebration lounge with warm string lighting",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 9,
  },
  {
    id: 10,
    title: "Reception & Celebration Atrium",
    caption: "Illustrative hospitality atrium — replaceable with verified VIRAAT photography.",
    category: "celebrations",
    mediaType: "image",
    mediaUrl: "/images/dining-ambiance.jpg",
    thumbnailUrl: "/images/dining-ambiance.jpg",
    altText: "Illustrative luxury hotel lobby atrium with brass jali screen",
    isPlaceholderVisual: true,
    isFeatured: false,
    sortOrder: 10,
  },
];

/* -------- Pure synchronous static accessors (zero DB / zero API) -------- */

export function getSiteSettings(): SiteSettings {
  return SITE_SETTINGS;
}

export function getActiveRooms(): Room[] {
  return ROOMS_DATA.filter((r) => r.isActive).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getRoomByIdOrSlug(idOrSlug: string): Room | null {
  const numericId = /^\d+$/.test(idOrSlug) ? Number(idOrSlug) : null;
  const match = numericId
    ? ROOMS_DATA.find((r) => r.id === numericId)
    : ROOMS_DATA.find((r) => r.slug === idOrSlug);
  return match ?? null;
}

export function getActivePoolData(): {
  slots: PoolTimeSlot[];
  packages: PoolPackage[];
} {
  return {
    slots: POOL_TIME_SLOTS.filter((s) => s.isActive).sort(
      (a, b) => a.sortOrder - b.sortOrder
    ),
    packages: POOL_PACKAGES.filter((p) => p.isActive).sort(
      (a, b) => a.sortOrder - b.sortOrder
    ),
  };
}

export function getActiveEventPackages(): EventPackage[] {
  return EVENT_PACKAGES.filter((p) => p.isActive).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}

export function getGalleryItems(category?: string): GalleryItem[] {
  const filtered =
    category && category !== "all"
      ? GALLERY_ITEMS.filter((item) => item.category === category)
      : GALLERY_ITEMS;
  return [...filtered].sort((a, b) => a.sortOrder - b.sortOrder);
}
