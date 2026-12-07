"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { buildWhatsappUrl } from "@/lib/utils";

interface FloatingConciergeProps {
  whatsappNumber?: string;
}

const QUICK_CATEGORIES = [
  { label: "Room Reservation", category: "Room Reservation" },
  { label: "Restaurant Table Booking", category: "Restaurant Table Reservation" },
  { label: "Swimming Pool Booking", category: "Swimming Pool Reservation" },
  { label: "Wedding & Engagement", category: "Wedding / Engagement Enquiry" },
  { label: "Birthday / Weekend Party", category: "Party & Celebration Enquiry" },
];

export function FloatingConcierge({
  whatsappNumber = BRAND.primaryWhatsapp,
}: FloatingConciergeProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="w-[290px] sm:w-[310px] border border-[#C8A96A]/40 bg-[#1C050B] text-[#FAF6F0] shadow-[0_24px_60px_rgba(12,2,5,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-[#C8A96A]/20 px-4 py-3.5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C8A96A]">
                  Direct Concierge
                </p>
                <p className="font-serif text-lg leading-tight">
                  VIRAAT Enquiries
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge menu"
                className="p-1 text-[#FAF6F0]/60 hover:text-[#FAF6F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-2">
              <p className="px-1 text-[10px] uppercase tracking-[0.2em] text-[#FAF6F0]/55">
                Start WhatsApp Enquiry
              </p>
              {QUICK_CATEGORIES.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsappUrl({
                    phone: whatsappNumber,
                    category: item.category,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#C8A96A]/20 bg-[#2A0810]/70 px-3 py-2.5 text-xs text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:bg-[#4A0E1C]"
                >
                  <span>{item.label}</span>
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                </a>
              ))}

              <div className="pt-2 border-t border-[#C8A96A]/15 space-y-1.5">
                <p className="px-1 text-[10px] uppercase tracking-[0.2em] text-[#FAF6F0]/55">
                  Call Front Desk
                </p>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={p.href}
                    className="flex items-center gap-2 px-2 py-1 text-xs text-[#DFC896] hover:text-[#FAF6F0] transition-colors"
                  >
                    <Phone className="h-3 w-3" />
                    <span>{p.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp & Call Concierge"
        className="group flex items-center gap-2.5 rounded-full border border-[#C8A96A]/55 bg-[#2A0810] px-4 py-3 text-[#FAF6F0] shadow-[0_14px_34px_rgba(18,4,7,0.45)] transition-all hover:scale-[1.03] hover:bg-[#4A0E1C] cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageCircle className="h-4 w-4" />
          )}
        </span>
        <span className="hidden sm:inline pr-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF6F0]">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
