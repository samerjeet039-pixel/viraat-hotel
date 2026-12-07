"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Search,
  Calendar,
  Users,
  CheckCircle2,
  MessageCircle,
  Clock,
} from "lucide-react";
import { BRAND } from "@/lib/constants";
import type { LocalBookingRecord } from "@/lib/types";
import {
  buildWhatsappUrl,
  findLocalBookingByRef,
  formatDisplayDate,
  formatINR,
  getLocalBookings,
  getStatusBadgeClasses,
} from "@/lib/utils";

export function BookingStatusModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && <BookingStatusDialogContent onClose={onClose} />}
    </AnimatePresence>
  );
}

function BookingStatusDialogContent({ onClose }: { onClose: () => void }) {
  const [reference, setReference] = useState("");
  const [notFoundRef, setNotFoundRef] = useState<string | null>(null);
  const [result, setResult] = useState<LocalBookingRecord | null>(null);
  const [recent] = useState<LocalBookingRecord[]>(() =>
    getLocalBookings().slice(0, 4)
  );
  const [error, setError] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reference.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your booking reference ID (e.g. VIR-RM-...).");
      return;
    }
    setError(null);
    const localMatch = findLocalBookingByRef(cleaned);
    if (localMatch) {
      setResult(localMatch);
      setNotFoundRef(null);
    } else {
      setResult(null);
      setNotFoundRef(cleaned);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#120407]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[#C8A96A]/35 bg-[#FAF6F0] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#7A5E2A]">
                  WhatsApp Reservation Concierge
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#2A0810]">
                  Check Booking Status
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 text-[#5E5154] hover:text-[#2A0810] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#5E5154]">
              View requests submitted from this browser or message{" "}
              <strong>{BRAND.name}</strong> directly on WhatsApp with your
              reference ID for live confirmation updates.
            </p>

            <form
              onSubmit={handleLookup}
              className="mt-5 flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value.toUpperCase())}
                placeholder="e.g. VIR-RM-20260415-1234"
                className="input-luxury flex-1 font-mono text-sm uppercase tracking-wider"
              />
              <button
                type="submit"
                className="btn-royal inline-flex items-center justify-center gap-2 bg-[#2A0810] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Lookup</span>
              </button>
            </form>

            {error && (
              <p className="mt-3 text-xs text-rose-800">{error}</p>
            )}

            {notFoundRef && (
              <div className="mt-4 border border-[#C8A96A]/45 bg-white p-4 text-xs text-[#5E5154] space-y-3">
                <p>
                  Reference{" "}
                  <strong className="font-mono text-[#2A0810]">
                    {notFoundRef}
                  </strong>{" "}
                  was not stored on this device. Tap below to confirm its latest
                  status directly with our front desk on WhatsApp.
                </p>
                <a
                  href={buildWhatsappUrl({
                    phone: BRAND.primaryWhatsapp,
                    category: "Booking Status Check",
                    referenceId: notFoundRef,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal inline-flex w-full items-center justify-center gap-2 bg-[#2A0810] px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Check Status on WhatsApp</span>
                </a>
              </div>
            )}

            {result && (
              <div className="mt-5 border border-[#C8A96A]/40 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A0810]/10 pb-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Reference ID
                    </div>
                    <div className="font-mono text-sm font-semibold text-[#2A0810]">
                      {result.referenceId}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${getStatusBadgeClasses(
                      result.status
                    )}`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {result.status}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#5E5154]">Category</dt>
                    <dd className="mt-0.5 font-medium text-[#1C1416]">
                      {result.categoryLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5E5154] inline-flex items-center gap-1">
                      <Users className="h-3 w-3" /> Guests
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1C1416]">
                      {result.guestCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5E5154] inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />{" "}
                      {result.checkOutDate ? "Stay Dates" : "Preferred Date"}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1C1416]">
                      {formatDisplayDate(result.bookingDate)}
                      {result.checkOutDate
                        ? ` → ${formatDisplayDate(result.checkOutDate)}`
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5E5154]">Tariff</dt>
                    <dd className="mt-0.5 font-medium text-[#1C1416]">
                      {formatINR(result.quotedAmount, "Confirmed on WhatsApp")}
                    </dd>
                  </div>
                </dl>

                {result.bookingTime && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-[#5E5154]">
                    <Clock className="h-3.5 w-3.5 text-[#9C7E42]" />
                    <span>Time: {result.bookingTime}</span>
                  </p>
                )}

                {result.summary && (
                  <p className="mt-3 border-t border-[#2A0810]/10 pt-2.5 text-xs text-[#5E5154]">
                    {result.summary}
                  </p>
                )}

                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#2A0810] px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Open in WhatsApp</span>
                </a>
              </div>
            )}

            {recent.length > 0 && !result && (
              <div className="mt-6 border-t border-[#2A0810]/10 pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
                  Recent Requests on This Device
                </p>
                <div className="mt-2.5 space-y-2">
                  {recent.map((item) => (
                    <button
                      key={item.referenceId}
                      type="button"
                      onClick={() => {
                        setReference(item.referenceId);
                        setResult(item);
                        setNotFoundRef(null);
                      }}
                      className="flex w-full items-center justify-between border border-[#2A0810]/12 bg-white px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#C8A96A] cursor-pointer"
                    >
                      <div>
                        <div className="font-mono font-semibold text-[#2A0810]">
                          {item.referenceId}
                        </div>
                        <div className="text-[11px] text-[#5E5154]">
                          {item.categoryLabel} ·{" "}
                          {formatDisplayDate(item.bookingDate)}
                        </div>
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-[#7A5E2A]">
                        View
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
      </motion.div>
    </motion.div>
  );
}
