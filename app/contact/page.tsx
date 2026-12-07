import React from "react";
import type { Metadata } from "next";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { BRAND } from "@/lib/constants";
import { buildWhatsappUrl } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact VIRAAT HOTEL & RESTAURANT at GT Road, Chitaura, Near Medical College, Fatehpur, Uttar Pradesh. Call +91 9935209000, +91 9140737517, or +91 7652056454.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const phones = [
    settings.phonePrimary || BRAND.phones[0].display,
    settings.phoneSecondary || BRAND.phones[1].display,
    settings.phoneTertiary || BRAND.phones[2].display,
  ].filter(Boolean);

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Direct Concierge"
        title="Contact Us"
        subtitle="We are located at GT Road, Chitaura, near Medical College, Fatehpur, Uttar Pradesh. Reach our reservation desk by phone, WhatsApp, or enquiry form."
        imageUrl="/images/dining-ambiance.jpg"
        imageAlt="Illustrative reception atrium"
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-8 text-[#FAF6F0] space-y-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#C8A96A]">
                  Property Address
                </p>
                <h2 className="mt-1 font-serif text-3xl">
                  VIRAAT HOTEL &amp; RESTAURANT
                </h2>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#FAF6F0]/85">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C8A96A]" />
                <address className="not-italic leading-relaxed">
                  {settings.address}
                  <br />
                  <span className="text-[#DFC896]">{settings.landmark}</span>
                </address>
              </div>

              <div className="border-t border-[#C8A96A]/20 pt-5 space-y-3">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#C8A96A]">
                  Booking &amp; Enquiry Numbers
                </p>
                {phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between border border-[#C8A96A]/25 bg-[#2A0810]/70 px-4 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:border-[#C8A96A] hover:text-[#DFC896]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#C8A96A]" />
                      {phone}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A96A]">
                      Call
                    </span>
                  </a>
                ))}
              </div>

              {settings.email && (
                <div className="border-t border-[#C8A96A]/20 pt-4 text-sm">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#FAF6F0]/55">
                    Official Email
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1 inline-block text-[#DFC896] hover:underline"
                  >
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={buildWhatsappUrl({
                    phone: settings.whatsappNumber,
                    category: "General Contact / Direction Enquiry",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal flex items-center justify-center gap-2 bg-[#C8A96A] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
                <a
                  href={settings.mapsLinkUrl || BRAND.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-[#FAF6F0]/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm whatsappNumber={settings.whatsappNumber} />
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
              Find Us on Google Maps
            </h3>
            <a
              href={settings.mapsLinkUrl || BRAND.mapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C] hover:text-[#9C7E42]"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="overflow-hidden border border-[#2A0810]/15 bg-[#120407] aspect-[16/7] min-h-[320px]">
            <iframe
              title="VIRAAT HOTEL & RESTAURANT Map — GT Road, Chitaura, Fatehpur"
              src={settings.mapsEmbedUrl || BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
