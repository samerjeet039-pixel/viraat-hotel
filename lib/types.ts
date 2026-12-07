export interface SiteSettings {
  id: string;
  brandName: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  phonePrimary: string;
  phoneSecondary: string;
  phoneTertiary: string;
  whatsappNumber: string;
  email: string | null;
  mapsLinkUrl: string;
  mapsEmbedUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl: string;
  aboutHeadline: string;
  aboutDescription: string;
  aboutVision: string;
  resortHeadline: string;
  resortDescription: string;
  resortHighlights: string[];
  poolOverview: string;
  poolFacilities: string[];
  poolPolicies: string[];
  poolGuidelines: string[];
  customLogoUrl: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
  socialYoutube: string | null;
}

export interface Room {
  id: number;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  bedInfo: string;
  maxAdults: number;
  maxChildren: number;
  maxOccupancy: number;
  roomSize: string | null;
  /** Nullable: never display fabricated prices. Null shows "Tariff on Request". */
  pricePerNight: number | null;
  /** Nullable: never invent room counts. */
  totalUnits: number | null;
  isActive: boolean;
  isAvailable: boolean;
  isPlaceholderVisual: boolean;
  facilities: string[];
  images: string[];
  sortOrder: number;
}

export interface PoolTimeSlot {
  id: number;
  label: string;
  startTime: string;
  endTime: string;
  /** Nullable: never invent capacities. */
  maxCapacity: number | null;
  isConfigured: boolean;
  isActive: boolean;
  notes: string | null;
  sortOrder: number;
}

export interface PoolPackage {
  id: number;
  name: string;
  description: string;
  durationLabel: string;
  /** Nullable: null renders "Rate on Request". */
  price: number | null;
  maxGuests: number | null;
  inclusions: string[];
  isActive: boolean;
  sortOrder: number;
}

export interface EventPackage {
  id: number;
  slug: string;
  name: string;
  category:
    | "wedding"
    | "engagement"
    | "anniversary"
    | "birthday"
    | "private_party"
    | "weekend_party"
    | "family_function"
    | "special_event";
  shortDescription: string;
  description: string;
  venueArea: string | null;
  capacityLabel: string | null;
  /** Nullable: never invent package prices. */
  price: number | null;
  highlights: string[];
  imageUrl: string;
  isPlaceholderVisual: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption: string | null;
  category:
    | "exterior"
    | "rooms"
    | "pool"
    | "resort"
    | "weddings"
    | "engagement"
    | "birthday"
    | "celebrations";
  mediaType: "image" | "video";
  mediaUrl: string;
  thumbnailUrl: string | null;
  altText: string;
  isPlaceholderVisual: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export interface LocalBookingRecord {
  referenceId: string;
  category: string;
  categoryLabel: string;
  status: string;
  bookingDate: string;
  checkOutDate?: string | null;
  bookingTime?: string | null;
  guestCount: number;
  quotedAmount?: number | null;
  summary?: string;
  whatsappUrl: string;
  createdAt: string;
}
