"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Info,
  MessageCircle,
} from "lucide-react";
import type { EventPackage } from "@/lib/types";
import { BRAND, type BookingCategory } from "@/lib/constants";
import {
  addDaysIso,
  buildEventEnquiryWhatsappUrl,
  formatDisplayDate,
  formatINR,
  generateReferenceId,
  getTodayIso,
  isValidEmailInput,
  isValidPhoneInput,
  openWhatsappChat,
  saveLocalBooking,
} from "@/lib/utils";

const EVENT_CATEGORY_OPTIONS = [
  { value: "table", label: "Restaurant Table Reservation" },
  { value: "wedding", label: "Wedding Ceremony / Reception" },
  { value: "engagement", label: "Engagement / Ring Ceremony" },
  { value: "anniversary", label: "Marriage Anniversary" },
  { value: "birthday", label: "Birthday Party Celebration" },
  { value: "weekend_party", label: "Weekend Party / Group Celebration" },
  {
    value: "general_event",
    label: "Private Party / Family Function / Special Event",
  },
] as const;

interface EventEnquiryFormProps {
  packages?: EventPackage[];
  defaultCategory?: string;
  whatsappNumber?: string;
  heading?: string;
  subheading?: string;
}

export function EventEnquiryForm({
  packages = [],
  defaultCategory = "wedding",
  whatsappNumber = BRAND.primaryWhatsapp,
  heading = "Submit Your Celebration or Table Enquiry",
  subheading = "Share your preferred date, time, guest estimate, and requirements. Clicking submit opens WhatsApp directly with your prepared booking message.",
}: EventEnquiryFormProps) {
  const searchParams = useSearchParams();
  const today = getTodayIso();

  const paramCat = searchParams.get("category");
  const validCat = EVENT_CATEGORY_OPTIONS.some((c) => c.value === paramCat)
    ? (paramCat as string)
    : defaultCategory;

  const isTableDefault = validCat === "table";
  const paramDate = searchParams.get("date");
  const paramGuests = searchParams.get("guests");
  const paramPkg = searchParams.get("packageId");

  const [category, setCategory] = useState(validCat);
  const [eventPackageId, setEventPackageId] = useState<string>(
    paramPkg && /^\d+$/.test(paramPkg) ? paramPkg : ""
  );
  const [bookingDate, setBookingDate] = useState(
    paramDate && paramDate >= today
      ? paramDate
      : isTableDefault
      ? today
      : addDaysIso(today, 14)
  );
  const [bookingTime, setBookingTime] = useState(
    isTableDefault ? "08:00 PM" : "07:00 PM"
  );
  const [guestCount, setGuestCount] = useState(
    paramGuests && Number(paramGuests) > 0
      ? Number(paramGuests)
      : isTableDefault
      ? 4
      : 80
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [venueRequirements, setVenueRequirements] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    categoryLabel: string;
    bookingDate: string;
    bookingTime: string;
    guestCount: number;
    whatsappUrl: string;
    popupOpened: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCategoryLabel =
    EVENT_CATEGORY_OPTIONS.find((o) => o.value === category)?.label || category;

  const selectedPackage = packages.find(
    (p) => String(p.id) === eventPackageId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(customerPhone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (customerEmail.trim() && !isValidEmailInput(customerEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (bookingDate < today) {
      setError("Preferred booking date cannot be in the past.");
      return;
    }
    if (guestCount < 1) {
      setError("Please enter expected number of guests.");
      return;
    }

    setError(null);
    const refCategory = (
      EVENT_CATEGORY_OPTIONS.some((o) => o.value === category)
        ? category
        : "general_event"
    ) as BookingCategory;
    const referenceId = generateReferenceId(refCategory);

    const whatsappUrl = buildEventEnquiryWhatsappUrl({
      phone: whatsappNumber,
      referenceId,
      bookingTypeLabel: selectedCategoryLabel,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      bookingDate,
      bookingTime: bookingTime.trim() || undefined,
      guestCount,
      packageName: selectedPackage?.name ?? null,
      venueRequirements: venueRequirements.trim() || undefined,
      additionalRequirements: additionalRequirements.trim() || undefined,
      message: message.trim() || undefined,
    });

    const popupOpened = openWhatsappChat(whatsappUrl);

    saveLocalBooking({
      referenceId,
      category: refCategory,
      categoryLabel: selectedCategoryLabel,
      status: "Prepared for WhatsApp",
      bookingDate,
      bookingTime: bookingTime.trim() || null,
      guestCount,
      quotedAmount: selectedPackage?.price ?? null,
      summary: selectedPackage?.name || venueRequirements.trim() || undefined,
      whatsappUrl,
      createdAt: new Date().toISOString(),
    });

    setReceipt({
      referenceId,
      categoryLabel: selectedCategoryLabel,
      bookingDate,
      bookingTime,
      guestCount,
      whatsappUrl,
      popupOpened,
    });
  };

  if (receipt) {
    return (
      <div className="border border-[#C8A96A]/50 bg-white p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF6F0] text-[#7A5E2A]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A5E2A]">
          WhatsApp Enquiry Prepared
        </p>
        <h3 className="mt-2 font-serif text-3xl text-[#2A0810]">
          Thank You, {customerName}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#5E5154]">
          {receipt.popupOpened
            ? `Your ${receipt.categoryLabel} for ${formatDisplayDate(
                receipt.bookingDate
              )} is prepared and opened in WhatsApp. Please review the message and manually press Send inside WhatsApp to deliver it to our desk.`
            : `Your ${receipt.categoryLabel} for ${formatDisplayDate(
                receipt.bookingDate
              )} is prepared (not yet sent). Tap the button below to open WhatsApp, review your details, and press Send.`}
        </p>

        <div className="mx-auto mt-6 flex max-w-md flex-col sm:flex-row items-center justify-between gap-3 border border-[#C8A96A]/45 bg-[#FAF6F0] px-5 py-4 text-left">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#5E5154]">
              Enquiry Reference ID
            </div>
            <div className="font-mono text-lg font-bold text-[#2A0810]">
              {receipt.referenceId}
            </div>
          </div>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard
                .writeText(receipt.referenceId)
                .catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex items-center gap-1.5 border border-[#2A0810]/25 bg-white px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={receipt.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Open WhatsApp Chat</span>
          </a>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="inline-flex items-center border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const isTable = category === "table";

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#2A0810]/14 bg-white p-6 sm:p-9 space-y-5 shadow-sm"
    >
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
          {heading}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5E5154]">
          {subheading}
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Customer Name *
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Email Address (Optional)
          </label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Booking Type *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-luxury"
          >
            {EVENT_CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            {isTable ? "Booking Date *" : "Preferred Event Date *"}
          </label>
          <input
            type="date"
            min={today}
            required
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Preferred Time
            </label>
            <select
              value={bookingTime}
              onChange={(e) => setBookingTime(e.target.value)}
              className="input-luxury"
            >
              {[
                "Morning",
                "12:00 PM",
                "01:00 PM",
                "02:00 PM",
                "04:00 PM",
                "06:00 PM",
                "07:00 PM",
                "08:00 PM",
                "09:00 PM",
                "10:00 PM",
                "Full Day / Evening",
              ].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Guests *
            </label>
            <input
              type="number"
              min={1}
              max={10000}
              required
              value={guestCount}
              onChange={(e) =>
                setGuestCount(Math.max(1, Number(e.target.value) || 1))
              }
              className="input-luxury"
            />
          </div>
        </div>

        {!isTable && packages.length > 0 && (
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
              Preferred Package (Optional)
            </label>
            <select
              value={eventPackageId}
              onChange={(e) => setEventPackageId(e.target.value)}
              className="input-luxury"
            >
              <option value="">Custom Consultation / No Specific Package</option>
              {packages.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  {p.name} — {formatINR(p.price, "Tariff on Request")}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            {isTable ? "Seating Preference (Optional)" : "Venue Requirements"}
          </label>
          <input
            type="text"
            value={venueRequirements}
            onChange={(e) => setVenueRequirements(e.target.value)}
            placeholder={
              isTable
                ? "e.g. Family table, indoor quiet seating, garden view"
                : "e.g. Outdoor lawn, indoor banquet hall, poolside evening setup, daytime ceremony"
            }
            className="input-luxury"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Special Requests / Additional Requirements
          </label>
          <input
            type="text"
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            placeholder={
              isTable
                ? "e.g. Birthday cake arrangement, baby chair, dietary preference"
                : "e.g. Guest room block, stage decor guidance, sound/lighting discussion, parking"
            }
            className="input-luxury"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Message / Celebration Details
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your event schedule, ceremonies, or questions..."
            className="input-luxury"
          />
        </div>
      </div>

      <div className="flex items-start gap-2.5 border border-[#C8A96A]/40 bg-[#FAF6F0] p-3.5 text-xs text-[#5E5154]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
        <span>
          Clicking below prepares a complete WhatsApp message with your exact
          selections and opens a direct chat with{" "}
          <strong>{BRAND.name}</strong> ({BRAND.phones[0].display}).
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="btn-royal flex-1 inline-flex items-center justify-center gap-2 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span>
            {isTable
              ? "Reserve Table on WhatsApp"
              : "Send Enquiry via WhatsApp"}
          </span>
        </button>
      </div>
    </form>
  );
}
