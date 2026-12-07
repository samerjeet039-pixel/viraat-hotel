"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  MessageCircle,
  Phone,
  Users,
  Waves,
} from "lucide-react";
import type { PoolPackage, PoolTimeSlot } from "@/lib/types";
import { BRAND } from "@/lib/constants";
import {
  addDaysIso,
  buildPoolBookingWhatsappUrl,
  buildWhatsappUrl,
  formatDisplayDate,
  formatINR,
  generateReferenceId,
  getTodayIso,
  isValidEmailInput,
  isValidPhoneInput,
  openWhatsappChat,
  saveLocalBooking,
} from "@/lib/utils";

interface PoolBookingFlowProps {
  slots: PoolTimeSlot[];
  packages: PoolPackage[];
  whatsappNumber?: string;
}

interface PoolReceipt {
  referenceId: string;
  bookingDate: string;
  slotLabel: string;
  packageName: string;
  guestCount: number;
  quotedAmount: number | null;
  whatsappUrl: string;
  popupOpened: boolean;
}

export function PoolBookingFlow({
  slots,
  packages,
  whatsappNumber = BRAND.primaryWhatsapp,
}: PoolBookingFlowProps) {
  const searchParams = useSearchParams();
  const today = getTodayIso();

  const initialDateParam = searchParams.get("date");
  const initialDate =
    initialDateParam && initialDateParam >= today
      ? initialDateParam
      : addDaysIso(today, 1);
  const initialGuests = Math.max(
    1,
    Number(searchParams.get("guests") || "2") || 2
  );
  const initialPkg = searchParams.get("packageId");

  const [date, setDate] = useState(initialDate);
  const [guestCount, setGuestCount] = useState(initialGuests);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(
    slots[0]?.id ?? null
  );
  const [selectedPackageId, setSelectedPackageId] = useState<number | null>(
    initialPkg && /^\d+$/.test(initialPkg)
      ? Number(initialPkg)
      : packages[0]?.id ?? null
  );

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [message, setMessage] = useState("");

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<PoolReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  // Quick 7-day interactive availability calendar strip
  const upcomingDates = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDaysIso(today, i)),
    [today]
  );

  const activeSlot = slots.find((s) => s.id === selectedSlotId) || null;
  const activePkg = packages.find((p) => p.id === selectedPackageId) || null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date < today) {
      setSubmitError("Please select today or an upcoming reservation date.");
      return;
    }
    if (!activeSlot) {
      setSubmitError("Please choose a swimming pool session slot.");
      return;
    }
    if (activeSlot.maxCapacity !== null && guestCount > activeSlot.maxCapacity) {
      setSubmitError(
        `This slot allows up to ${activeSlot.maxCapacity} guests.`
      );
      return;
    }
    if (activePkg?.maxGuests && guestCount > activePkg.maxGuests) {
      setSubmitError(
        `${activePkg.name} supports up to ${activePkg.maxGuests} guests.`
      );
      return;
    }
    if (customerName.trim().length < 2) {
      setSubmitError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(customerPhone)) {
      setSubmitError("Please enter a valid phone number.");
      return;
    }
    if (customerEmail.trim() && !isValidEmailInput(customerEmail)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    setSubmitError(null);
    const referenceId = generateReferenceId("pool");
    const slotTime = activeSlot.isConfigured
      ? `${activeSlot.startTime} – ${activeSlot.endTime}`
      : undefined;

    const whatsappUrl = buildPoolBookingWhatsappUrl({
      phone: whatsappNumber,
      referenceId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      bookingDate: date,
      slotLabel: activeSlot.label,
      slotTime,
      packageName: activePkg?.name || "Standard Pool Request",
      packagePrice: activePkg?.price ?? null,
      guestCount,
      additionalRequirements: additionalRequirements.trim() || undefined,
      message: message.trim() || undefined,
    });

    const popupOpened = openWhatsappChat(whatsappUrl);

    saveLocalBooking({
      referenceId,
      category: "pool",
      categoryLabel: "Swimming Pool Reservation",
      status: "Prepared for WhatsApp",
      bookingDate: date,
      bookingTime: slotTime ? `${activeSlot.label} (${slotTime})` : activeSlot.label,
      guestCount,
      quotedAmount: activePkg?.price ?? null,
      summary: `${activeSlot.label} · ${activePkg?.name || "Standard"}`,
      whatsappUrl,
      createdAt: new Date().toISOString(),
    });

    setReceipt({
      referenceId,
      bookingDate: date,
      slotLabel: activeSlot.label,
      packageName: activePkg?.name || "Standard Pool Request",
      guestCount,
      quotedAmount: activePkg?.price ?? null,
      whatsappUrl,
      popupOpened,
    });
    window.scrollTo({ top: 240, behavior: "smooth" });
  };

  if (receipt) {
    return (
      <div className="mx-auto max-w-2xl border border-[#C8A96A]/50 bg-white p-8 sm:p-10 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF6F0] text-[#7A5E2A]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A5E2A]">
          WhatsApp Message Prepared
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
          Pool Reservation Ready
        </h2>
        <p className="mt-3 text-sm text-[#5E5154]">
          {receipt.popupOpened
            ? "Your swimming pool message is prepared and opened in WhatsApp. Please review the pre-filled details and manually press Send in WhatsApp to submit your request to our front desk."
            : "Your swimming pool message is prepared (not yet sent). Click the button below to open WhatsApp, review your details, and press Send."}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border border-[#C8A96A]/45 bg-[#FAF6F0] px-5 py-4 text-left">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#5E5154]">
              Reservation Reference ID
            </div>
            <div className="font-mono text-xl font-bold text-[#2A0810]">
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
            className="inline-flex items-center gap-1.5 border border-[#2A0810]/25 bg-white px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copied ? "Copied" : "Copy ID"}</span>
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#2A0810]/10 py-5 text-left text-sm">
          <div>
            <dt className="text-xs text-[#5E5154]">Date</dt>
            <dd className="font-medium text-[#2A0810]">
              {formatDisplayDate(receipt.bookingDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5E5154]">Guests</dt>
            <dd className="font-medium text-[#2A0810]">{receipt.guestCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#5E5154]">Session Slot</dt>
            <dd className="font-medium text-[#2A0810]">{receipt.slotLabel}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#5E5154]">Package</dt>
            <dd className="font-medium text-[#2A0810]">
              {receipt.packageName} ·{" "}
              {formatINR(receipt.quotedAmount, "Rate on Request")}
            </dd>
          </div>
        </dl>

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
            New Request
          </button>
          <Link
            href="/swimming-pool"
            className="inline-flex items-center border border-[#2A0810]/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5154] hover:text-[#2A0810]"
          >
            Pool Overview
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
    >
      <div className="lg:col-span-8 space-y-6">
        {/* 1. Date & Guest Selector */}
        <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-7">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
            1. Select Date &amp; Guest Count
          </h2>
          <p className="mt-1 text-xs text-[#5E5154]">
            Quick-select an upcoming day or pick any future date below.
          </p>

          {/* 7-day strip */}
          <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
            {upcomingDates.map((d) => {
              const dt = new Date(`${d}T00:00:00Z`);
              const dayName = dt.toLocaleDateString("en-IN", {
                weekday: "short",
                timeZone: "UTC",
              });
              const dayNum = dt.getUTCDate();
              const month = dt.toLocaleDateString("en-IN", {
                month: "short",
                timeZone: "UTC",
              });
              const active = date === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDate(d)}
                  className={`flex flex-col items-center border py-2.5 px-1 transition-colors cursor-pointer ${
                    active
                      ? "border-[#2A0810] bg-[#2A0810] text-[#FAF6F0]"
                      : "border-[#2A0810]/15 bg-[#FAF6F0]/60 text-[#2A0810] hover:border-[#C8A96A]"
                  }`}
                >
                  <span className="text-[9.5px] uppercase tracking-wider opacity-75">
                    {dayName}
                  </span>
                  <span className="font-serif text-xl font-semibold leading-tight">
                    {dayNum}
                  </span>
                  <span className="text-[9.5px] uppercase opacity-75">
                    {month}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                Exact Date
              </label>
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="input-luxury"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                Number of Guests
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={guestCount}
                onChange={(e) =>
                  setGuestCount(Math.max(1, Number(e.target.value) || 1))
                }
                required
                className="input-luxury"
              />
            </div>
          </div>
        </div>

        {/* 2. Time Slots */}
        <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
              2. Choose Preferred Time Slot
            </h2>
            <span className="text-xs text-[#5E5154]">
              {formatDisplayDate(date)}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {slots.map((slot) => {
              const selected = selectedSlotId === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`flex flex-col justify-between border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[#C8A96A] bg-[#2A0810] text-[#FAF6F0]"
                      : "border-[#2A0810]/15 bg-[#FAF6F0]/55 text-[#2A0810] hover:border-[#C8A96A]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Waves
                        className={`h-4 w-4 ${
                          selected ? "text-[#DFC896]" : "text-[#9C7E42]"
                        }`}
                      />
                      <span
                        className={`text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
                          selected ? "text-[#DFC896]" : "text-emerald-800"
                        }`}
                      >
                        {selected ? "Selected" : "Open"}
                      </span>
                    </div>
                    <div className="mt-2.5 font-serif text-xl leading-snug">
                      {slot.label}
                    </div>
                    <div
                      className={`mt-1 inline-flex items-center gap-1 text-xs ${
                        selected ? "text-[#FAF6F0]/80" : "text-[#5E5154]"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      <span>
                        {slot.isConfigured
                          ? `${slot.startTime} – ${slot.endTime}`
                          : "Timing via WhatsApp"}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`mt-4 border-t pt-2.5 text-[10.5px] ${
                      selected
                        ? "border-[#C8A96A]/25 text-[#DFC896]"
                        : "border-[#2A0810]/10 text-[#5E5154]"
                    }`}
                  >
                    {slot.maxCapacity !== null
                      ? `Up to ${slot.maxCapacity} Guests`
                      : "Direct confirmation via WhatsApp"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Select Package */}
        <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-7">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
            3. Select Pool Package
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3.5">
            {packages.map((pkg) => {
              const selected = selectedPackageId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border p-5 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[#C8A96A] bg-[#FAF6F0] ring-1 ring-[#C8A96A]"
                      : "border-[#2A0810]/15 bg-white hover:border-[#C8A96A]/60"
                  }`}
                >
                  <div>
                    <div className="font-serif text-xl text-[#2A0810]">
                      {pkg.name}
                    </div>
                    <p className="mt-1 text-xs text-[#5E5154]">
                      {pkg.description}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-[#7A5E2A]">
                      <span>{pkg.durationLabel}</span>
                      {pkg.maxGuests && <span>· Max {pkg.maxGuests} guests</span>}
                    </div>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <div className="font-serif text-xl font-semibold text-[#2A0810]">
                      {formatINR(pkg.price, "Rate on Request")}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A5E2A]">
                      {selected ? "Selected ✓" : "Select"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Guest Details */}
        <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-7 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
            4. Your Contact Details
          </h2>

          {submitError && (
            <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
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
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                Additional Requirements (Optional)
              </label>
              <input
                type="text"
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                placeholder="e.g. Family session, kids accompanying, birthday setup query"
                className="input-luxury"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                Message (Optional)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share any special requests or preferred timing notes..."
                className="input-luxury"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 border border-[#C8A96A]/40 bg-[#FAF6F0] p-3.5 text-xs text-[#5E5154]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
            <span>
              No online payment is required. Clicking below prepares your
              complete reservation message and opens WhatsApp directly with our
              pool desk.
            </span>
          </div>

          <button
            type="submit"
            disabled={!selectedSlotId}
            className="btn-royal inline-flex w-full items-center justify-center gap-2 bg-[#2A0810] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF6F0] hover:bg-[#4A0E1C] disabled:opacity-50 cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Book Pool Slot on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Right Summary Panel */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
        <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-6 text-[#FAF6F0]">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A]">
            Reservation Summary
          </p>
          <h3 className="mt-1 font-serif text-2xl">Swimming Pool Session</h3>

          <div className="mt-5 space-y-3 border-y border-[#C8A96A]/20 py-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#C8A96A]" /> Date
              </span>
              <span className="font-medium">{formatDisplayDate(date)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#C8A96A]" /> Time Slot
              </span>
              <span className="font-medium text-right">
                {activeSlot ? activeSlot.label : "Not selected"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#C8A96A]" /> Guests
              </span>
              <span className="font-medium">{guestCount}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#FAF6F0]/65">Package</span>
              <span className="font-medium text-right">
                {activePkg?.name || "Standard"}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-xs text-[#FAF6F0]/70">Applicable Rate</span>
            <span className="font-serif text-xl text-[#DFC896]">
              {formatINR(activePkg?.price, "Rate on Request")}
            </span>
          </div>
        </div>

        <div className="border border-[#2A0810]/12 bg-white p-5 text-xs text-[#5E5154] space-y-3">
          <p className="font-semibold uppercase tracking-[0.18em] text-[#2A0810]">
            Pool Desk Enquiries
          </p>
          {BRAND.phones.map((p) => (
            <a
              key={p.raw}
              href={p.href}
              className="flex items-center gap-2 text-[#2A0810] hover:text-[#9C7E42]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
              <span>{p.display}</span>
            </a>
          ))}
          <a
            href={buildWhatsappUrl({
              phone: whatsappNumber,
              category: "Swimming Pool Booking Enquiry",
              customerName: customerName.trim() || undefined,
              date,
              time: activeSlot?.label,
              guests: guestCount,
              details: activePkg?.name,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 border border-[#2A0810]/20 px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] hover:border-[#C8A96A]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#1B8A4B]" />
            <span>WhatsApp Pool Desk</span>
          </a>
        </div>
      </aside>
    </form>
  );
}
