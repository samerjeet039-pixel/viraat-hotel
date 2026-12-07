"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";
import {
  buildContactWhatsappUrl,
  generateReferenceId,
  isValidEmailInput,
  isValidPhoneInput,
  openWhatsappChat,
} from "@/lib/utils";

export function ContactForm({
  whatsappNumber = BRAND.primaryWhatsapp,
}: {
  whatsappNumber?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentState, setSentState] = useState<{
    refId: string;
    whatsappUrl: string;
    popupOpened: boolean;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (email.trim() && !isValidEmailInput(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (subject.trim().length < 2) {
      setError("Please provide a subject.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Please share your enquiry message.");
      return;
    }

    setError(null);
    const refId = generateReferenceId("contact");
    const whatsappUrl = buildContactWhatsappUrl({
      phone: whatsappNumber,
      referenceId: refId,
      name: name.trim(),
      customerPhone: phone.trim(),
      email: email.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
    });

    const popupOpened = openWhatsappChat(whatsappUrl);
    setSentState({ refId, whatsappUrl, popupOpened });
  };

  if (sentState) {
    return (
      <div className="border border-[#C8A96A]/45 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#7A5E2A]" />
        <h3 className="mt-3 font-serif text-3xl text-[#2A0810]">
          WhatsApp Message Ready
        </h3>
        <p className="mt-2 text-sm text-[#5E5154]">
          {sentState.popupOpened
            ? "Your message is prepared and opened in WhatsApp — please press Send inside WhatsApp to deliver it (reference "
            : "Your message is prepared (not yet sent). Tap the button below to open WhatsApp and press Send (reference "}
          <span className="font-mono font-semibold text-[#2A0810]">
            {sentState.refId}
          </span>
          ).
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={sentState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Open WhatsApp Chat</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSentState(null);
              setName("");
              setPhone("");
              setEmail("");
              setSubject("");
              setMessage("");
            }}
            className="border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#2A0810]/12 bg-white p-6 sm:p-9 space-y-4"
    >
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
          Send an Enquiry Message
        </h3>
        <p className="mt-1 text-xs text-[#5E5154]">
          Have a general question, group request, or feedback? Send it directly
          to our desk on WhatsApp.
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
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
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
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-luxury"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Group stay, wedding visit, table reservation"
            className="input-luxury"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
            Message *
          </label>
          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How may VIRAAT HOTEL & RESTAURANT assist you?"
            className="input-luxury"
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn-royal inline-flex items-center justify-center gap-2 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span>Send via WhatsApp</span>
      </button>
    </form>
  );
}
