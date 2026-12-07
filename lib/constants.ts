export const BRAND = {
  name: "VIRAAT HOTEL & RESTAURANT",
  shortName: "VIRAAT",
  subtitle: "HOTEL & RESTAURANT",
  address: "GT Road, Chitaura, Fatehpur, Uttar Pradesh, India",
  landmark: "Near Medical College",
  fullAddress:
    "GT Road, Chitaura, Near Medical College, Fatehpur, Uttar Pradesh, India",
  city: "Fatehpur",
  state: "Uttar Pradesh",
  country: "India",
  phones: [
    { display: "+91 9935209000", href: "tel:+919935209000", raw: "919935209000" },
    { display: "+91 9140737517", href: "tel:+919140737517", raw: "919140737517" },
    { display: "+91 7652056454", href: "tel:+917652056454", raw: "917652056454" },
  ],
  /** Existing hotel WhatsApp number configured for direct Click-to-Chat (wa.me) */
  primaryWhatsapp: "919935209000",
  mapsQuery:
    "VIRAAT Hotel & Restaurant, GT Road, Chitaura, Near Medical College, Fatehpur, Uttar Pradesh, India",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=GT+Road+Chitaura+Near+Medical+College+Fatehpur+Uttar+Pradesh+India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Chitaura+GT+Road+Fatehpur+Uttar+Pradesh+India&output=embed",
} as const;

export const BOOKING_CATEGORIES = [
  { value: "room", label: "Room Reservation", prefix: "RM" },
  { value: "table", label: "Table Reservation", prefix: "TB" },
  { value: "pool", label: "Swimming Pool Reservation", prefix: "PL" },
  { value: "wedding", label: "Wedding Enquiry", prefix: "WD" },
  { value: "engagement", label: "Engagement Enquiry", prefix: "EN" },
  { value: "birthday", label: "Birthday Party Reservation", prefix: "BD" },
  { value: "anniversary", label: "Anniversary Enquiry", prefix: "AN" },
  { value: "weekend_party", label: "Weekend Party Reservation", prefix: "WP" },
  { value: "general_event", label: "General Event Enquiry", prefix: "EV" },
] as const;

export type BookingCategory = (typeof BOOKING_CATEGORIES)[number]["value"];

export const GALLERY_CATEGORIES = [
  { value: "all", label: "All Views" },
  { value: "exterior", label: "Hotel Exterior" },
  { value: "rooms", label: "Rooms & Suites" },
  { value: "pool", label: "Swimming Pool" },
  { value: "resort", label: "Resort Areas" },
  { value: "weddings", label: "Weddings" },
  { value: "engagement", label: "Engagements" },
  { value: "birthday", label: "Birthday Parties" },
  { value: "celebrations", label: "Celebrations" },
] as const;

export const EVENT_PACKAGE_CATEGORIES = [
  { value: "wedding", label: "Wedding Ceremonies", bookingCategory: "wedding" },
  { value: "engagement", label: "Engagement Ceremonies", bookingCategory: "engagement" },
  { value: "anniversary", label: "Marriage Anniversaries", bookingCategory: "anniversary" },
  { value: "birthday", label: "Birthday Celebrations", bookingCategory: "birthday" },
  { value: "private_party", label: "Private Celebrations", bookingCategory: "general_event" },
  { value: "weekend_party", label: "Weekend Parties", bookingCategory: "weekend_party" },
  { value: "family_function", label: "Family Functions", bookingCategory: "general_event" },
  { value: "special_event", label: "Special Events", bookingCategory: "general_event" },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Resort Experience", href: "/resort" },
  { label: "Swimming Pool", href: "/swimming-pool" },
  {
    label: "Weddings & Events",
    href: "/weddings-events",
    children: [
      { label: "Weddings & Grand Events", href: "/weddings-events" },
      { label: "Event Enquiry Form", href: "/event-enquiry" },
      { label: "Parties & Celebrations", href: "/celebrations" },
    ],
  },
  { label: "Celebrations", href: "/celebrations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
