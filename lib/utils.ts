import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { BOOKING_CATEGORIES, BRAND, type BookingCategory } from "./constants";
import type { LocalBookingRecord } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(
  amount: number | null | undefined,
  fallback = "Tariff on Request"
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return fallback;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diff = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff > 0 ? diff : 0;
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

export function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatDisplayDate(isoDate: string | null | undefined): string {
  if (!isoDate) return "—";
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function generateReferenceId(
  category: BookingCategory | "contact"
): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  const found = BOOKING_CATEGORIES.find((c) => c.value === category);
  const prefix = category === "contact" ? "CT" : found?.prefix ?? "BK";
  return `VIR-${prefix}-${y}${m}${d}-${rand}`;
}

export function getCategoryLabel(category: string): string {
  return (
    BOOKING_CATEGORIES.find((c) => c.value === category)?.label ?? category
  );
}

/**
 * Removes spaces, brackets, hyphens, dots, and plus signs while keeping the country code.
 */
export function sanitizeWhatsAppPhone(phone: string): string {
  return phone.replace(/[\s()[\]\-+.]/g, "").replace(/[^0-9]/g, "");
}

/**
 * Single reusable frontend utility for official WhatsApp Click-to-Chat URLs.
 * - Strips spaces, brackets, hyphens, and the `+` sign while preserving country code.
 * - Validates that both phone number and message are non-empty.
 * - URL-encodes the complete message.
 * - Uses zero external APIs, access tokens, keys, or backend requests.
 * Format: https://wa.me/EXISTING_HOTEL_WHATSAPP_NUMBER?text=URL_ENCODED_MESSAGE
 */
export function createWhatsAppLink(phone: string, message: string): string {
  const sanitizedPhone = sanitizeWhatsAppPhone(phone || "");
  const cleanedMessage = (message || "").trim();

  if (!sanitizedPhone || sanitizedPhone.length < 8) {
    throw new Error("A valid WhatsApp phone number with country code is required.");
  }
  if (!cleanedMessage) {
    throw new Error("A non-empty WhatsApp message is required.");
  }

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(cleanedMessage)}`;
}

/**
 * Builds a validated direct WhatsApp Click-to-Chat URL defaulting to the hotel's
 * existing configured WhatsApp number (`919935209000`) when no override is passed.
 */
export function buildRawWhatsappUrl(message: string, phone?: string): string {
  const target = sanitizeWhatsAppPhone(phone || "") || BRAND.primaryWhatsapp;
  const cleanedMessage =
    (message || "").trim() ||
    `Hello ${BRAND.name}! I would like to make an enquiry.`;
  return createWhatsAppLink(target, cleanedMessage);
}

export function buildWhatsappUrl(params: {
  phone?: string;
  category?: string;
  customerName?: string;
  date?: string;
  time?: string;
  guests?: number | string;
  details?: string;
  specialRequests?: string;
  referenceId?: string;
}): string {
  const lines = [
    `Hello ${BRAND.name}!`,
    params.category
      ? `I would like to make an enquiry regarding: ${params.category}.`
      : "I would like to make a booking enquiry.",
    "",
    params.referenceId ? `Reference ID: ${params.referenceId}` : null,
    params.customerName ? `Customer Name: ${params.customerName}` : null,
    params.date ? `Booking Date: ${params.date}` : null,
    params.time ? `Preferred Time: ${params.time}` : null,
    params.guests ? `Number of Guests: ${params.guests}` : null,
    params.details ? `Details: ${params.details}` : null,
    params.specialRequests
      ? `Special Requests: ${params.specialRequests}`
      : null,
    "",
    "Please confirm availability and further details.",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

export function buildRoomBookingWhatsappUrl(params: {
  phone?: string;
  referenceId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  roomName: string;
  roomCategory?: string;
  roomsCount: number;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  arrivalTime?: string;
  adults: number;
  children: number;
  estimatedTotal?: number | null;
  additionalRequirements?: string;
  message?: string;
}): string {
  const guestSummary = `${params.adults} ${
    params.adults === 1 ? "Adult" : "Adults"
  }${
    params.children > 0
      ? `, ${params.children} ${params.children === 1 ? "Child" : "Children"}`
      : ""
  }`;

  const specialParts = [params.additionalRequirements, params.message]
    .map((s) => s?.trim())
    .filter(Boolean);

  const lines = [
    `Hello ${BRAND.name}!`,
    "I would like to request a Room Booking.",
    "",
    `Reference ID: ${params.referenceId}`,
    `Booking Type: Room Reservation`,
    `Customer Name: ${params.customerName}`,
    `Phone Number: ${params.customerPhone}`,
    params.customerEmail ? `Email: ${params.customerEmail}` : null,
    `Room Type: ${params.roomName}${
      params.roomCategory ? ` (${params.roomCategory})` : ""
    }`,
    `Rooms Required: ${params.roomsCount}`,
    `Check-In Date: ${formatDisplayDate(params.checkInDate)} (${
      params.checkInDate
    })`,
    `Check-Out Date: ${formatDisplayDate(params.checkOutDate)} (${
      params.checkOutDate
    })`,
    `Duration: ${params.nights} ${params.nights === 1 ? "Night" : "Nights"}`,
    params.arrivalTime ? `Preferred Check-In Time: ${params.arrivalTime}` : null,
    `Number of Guests: ${guestSummary}`,
    `Estimated Tariff: ${formatINR(params.estimatedTotal, "Tariff on Request")}`,
    specialParts.length > 0
      ? `Special Requests: ${specialParts.join(" | ")}`
      : null,
    "",
    "Please confirm availability and booking details.",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

export function buildPoolBookingWhatsappUrl(params: {
  phone?: string;
  referenceId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  bookingDate: string;
  slotLabel: string;
  slotTime?: string;
  packageName: string;
  packagePrice?: number | null;
  guestCount: number;
  additionalRequirements?: string;
  message?: string;
}): string {
  const specialParts = [params.additionalRequirements, params.message]
    .map((s) => s?.trim())
    .filter(Boolean);

  const lines = [
    `Hello ${BRAND.name}!`,
    "I would like to request a Swimming Pool Reservation.",
    "",
    `Reference ID: ${params.referenceId}`,
    `Booking Type: Swimming Pool Reservation`,
    `Customer Name: ${params.customerName}`,
    `Phone Number: ${params.customerPhone}`,
    params.customerEmail ? `Email: ${params.customerEmail}` : null,
    `Booking Date: ${formatDisplayDate(params.bookingDate)} (${
      params.bookingDate
    })`,
    `Booking Time / Slot: ${params.slotLabel}${
      params.slotTime ? ` (${params.slotTime})` : ""
    }`,
    `Number of Guests: ${params.guestCount}`,
    `Selected Package: ${params.packageName}`,
    `Applicable Rate: ${formatINR(params.packagePrice, "Rate on Request")}`,
    specialParts.length > 0
      ? `Special Requests: ${specialParts.join(" | ")}`
      : null,
    "",
    "Please confirm slot timing and reservation details.",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

export function buildEventEnquiryWhatsappUrl(params: {
  phone?: string;
  referenceId: string;
  bookingTypeLabel: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  bookingDate: string;
  bookingTime?: string;
  guestCount: number;
  packageName?: string | null;
  venueRequirements?: string;
  additionalRequirements?: string;
  message?: string;
}): string {
  const lines = [
    `Hello ${BRAND.name}!`,
    `I would like to submit a ${params.bookingTypeLabel}.`,
    "",
    `Reference ID: ${params.referenceId}`,
    `Booking Type: ${params.bookingTypeLabel}`,
    `Customer Name: ${params.customerName}`,
    `Phone Number: ${params.customerPhone}`,
    params.customerEmail ? `Email: ${params.customerEmail}` : null,
    `Booking Date: ${formatDisplayDate(params.bookingDate)} (${
      params.bookingDate
    })`,
    params.bookingTime ? `Booking Time: ${params.bookingTime}` : null,
    `Number of Guests: ${params.guestCount}`,
    params.packageName ? `Preferred Package: ${params.packageName}` : null,
    params.venueRequirements
      ? `Venue / Seating Preference: ${params.venueRequirements}`
      : null,
    params.additionalRequirements
      ? `Special Requests: ${params.additionalRequirements}`
      : null,
    params.message ? `Message: ${params.message}` : null,
    "",
    "Please confirm availability and pricing details.",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

export function buildContactWhatsappUrl(params: {
  phone?: string;
  referenceId: string;
  name: string;
  customerPhone: string;
  email?: string;
  subject: string;
  message: string;
}): string {
  const lines = [
    `Hello ${BRAND.name}!`,
    "I have an enquiry from your website.",
    "",
    `Reference ID: ${params.referenceId}`,
    `Customer Name: ${params.name}`,
    `Phone Number: ${params.customerPhone}`,
    params.email ? `Email: ${params.email}` : null,
    `Subject: ${params.subject}`,
    `Message: ${params.message}`,
    "",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

export function buildOrderWhatsappUrl(params: {
  phone?: string;
  customerName: string;
  items: { name: string; quantity: number; price?: number | null }[];
  totalAmount?: number | null;
  specialInstructions?: string;
}): string {
  const validItems = params.items.filter(
    (item) => item.name.trim().length > 0 && item.quantity > 0
  );
  const itemLines = validItems.map((item) => {
    const subtotal =
      typeof item.price === "number" && !Number.isNaN(item.price)
        ? ` (${formatINR(item.price * item.quantity)})`
        : "";
    return `- ${item.name.trim()} x ${item.quantity}${subtotal}`;
  });
  const computedTotal =
    params.totalAmount !== undefined
      ? params.totalAmount
      : validItems.length > 0 &&
        validItems.every((i) => typeof i.price === "number")
      ? validItems.reduce((sum, i) => sum + (i.price || 0) * i.quantity, 0)
      : undefined;

  const lines = [
    `Hello ${BRAND.name}!`,
    "I would like to place an order.",
    "",
    params.customerName.trim()
      ? `Customer Name: ${params.customerName.trim()}`
      : null,
    itemLines.length > 0 ? "Order Details:" : null,
    ...itemLines,
    computedTotal !== undefined
      ? `Total Amount: ${formatINR(computedTotal, "Confirmed on WhatsApp")}`
      : null,
    params.specialInstructions?.trim()
      ? `Special Instructions: ${params.specialInstructions.trim()}`
      : null,
    "",
    "Please confirm my order.",
    "Thank you!",
  ].filter((line): line is string => line !== null);

  return buildRawWhatsappUrl(lines.join("\n"), params.phone);
}

/**
 * Opens a direct WhatsApp Click-to-Chat link safely from a user click/submit event.
 * The customer reviews the prepared message in WhatsApp and manually presses Send.
 * Returns true if a new tab was opened; false if blocked by a browser popup blocker
 * (callers also display an explicit target="_blank" rel="noopener noreferrer" anchor link).
 */
export function openWhatsappChat(url: string): boolean {
  if (typeof window === "undefined") return false;
  if (!url.startsWith("https://wa.me/")) return false;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  return Boolean(popup);
}

export function isValidPhoneInput(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length >= 8 &&
    trimmed.length <= 20 &&
    /^[+0-9\s()-]+$/.test(trimmed)
  );
}

export function isValidEmailInput(value: string): boolean {
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/* -------- Local browser booking history (localStorage, zero DB) -------- */
const LOCAL_BOOKINGS_KEY = "viraat_recent_whatsapp_requests";

export function getLocalBookings(): LocalBookingRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalBookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalBooking(record: LocalBookingRecord): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalBookings().filter(
      (r) => r.referenceId !== record.referenceId
    );
    const updated = [record, ...existing].slice(0, 20);
    window.localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(updated));
  } catch {
    // localStorage unavailable or quota exceeded
  }
}

export function findLocalBookingByRef(
  referenceId: string
): LocalBookingRecord | null {
  const target = referenceId.trim().toUpperCase();
  if (!target) return null;
  return (
    getLocalBookings().find(
      (r) => r.referenceId.toUpperCase() === target
    ) ?? null
  );
}

export function getStatusBadgeClasses(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-emerald-950/10 text-emerald-800 border-emerald-700/30";
    case "prepared for whatsapp":
    case "sent via whatsapp":
    case "pending":
      return "bg-amber-950/10 text-amber-800 border-amber-700/30";
    case "rejected":
      return "bg-rose-950/10 text-rose-800 border-rose-700/30";
    case "cancelled":
      return "bg-stone-500/10 text-stone-700 border-stone-500/30";
    default:
      return "bg-[#C8A96A]/20 text-[#5C4618] border-[#C8A96A]/50";
  }
}
