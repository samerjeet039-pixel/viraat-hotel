import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { getActiveEventPackages, getSiteSettings } from "@/lib/data";
import { BRAND } from "@/lib/constants";
import { PageBanner } from "@/components/layout/PageBanner";
import { EventEnquiryForm } from "@/components/booking/EventEnquiryForm";

export const metadata: Metadata = {
  title: "Table, Wedding, Event & Party Enquiry",
  description:
    "Reserve a restaurant table or submit a wedding, engagement, anniversary, birthday party, or weekend event enquiry directly via WhatsApp at VIRAAT HOTEL & RESTAURANT, Fatehpur.",
  alternates: { canonical: "/event-enquiry" },
};

export default function EventEnquiryPage() {
  const packages = getActiveEventPackages();
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Events & Celebrations Desk"
        title="Event Enquiry"
        subtitle="Share your event category, preferred date, guest count, and venue needs. Receive an instant enquiry reference ID and optional WhatsApp follow-up."
        imageUrl="/images/banquet-hall.jpg"
        imageAlt="Illustrative luxury banquet hall setting"
        breadcrumbs={[
          { label: "Weddings & Events", href: "/weddings-events" },
          { label: "Event Enquiry" },
        ]}
      />

      <section className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="bg-white p-10 text-center">Loading form...</div>}>
              <EventEnquiryForm
                packages={packages}
                whatsappNumber={settings.whatsappNumber}
              />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-7 text-[#FAF6F0] space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A]">
                  How It Works
                </p>
                <h3 className="mt-1 font-serif text-2xl">
                  Personalised Consultation
                </h3>
              </div>
              <ol className="space-y-3 text-xs leading-relaxed text-[#FAF6F0]/80">
                <li>
                  <strong className="text-[#DFC896]">01. Send via WhatsApp:</strong>{" "}
                  Your details and unique reference ID open directly in WhatsApp
                  ready to send to our desk.
                </li>
                <li>
                  <strong className="text-[#DFC896]">02. Availability Review:</strong>{" "}
                  Our management verifies venue schedules for your preferred date.
                </li>
                <li>
                  <strong className="text-[#DFC896]">03. Site Visit &amp; Quote:</strong>{" "}
                  Visit our GT Road property to inspect spaces and finalize
                  official package pricing.
                </li>
              </ol>

              <div className="border-t border-[#C8A96A]/20 pt-5 space-y-2.5 text-xs">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8A96A]">
                  Direct Event Numbers
                </p>
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={p.href}
                    className="flex items-center gap-2 text-[#FAF6F0] hover:text-[#DFC896]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                    <span>{p.display}</span>
                  </a>
                ))}
                <p className="pt-2 flex items-start gap-2 text-[#FAF6F0]/70">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A96A]" />
                  <span>{BRAND.fullAddress}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
