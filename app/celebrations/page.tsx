import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Check, MessageCircle, PartyPopper } from "lucide-react";
import { getActiveEventPackages, getSiteSettings } from "@/lib/data";
import { buildWhatsappUrl, formatINR } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  Reveal,
  SectionHeading,
  TiltCard3D,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";
import { EventEnquiryForm } from "@/components/booking/EventEnquiryForm";

export const metadata: Metadata = {
  title: "Parties & Weekend Celebrations",
  description:
    "Plan weekend parties, birthday parties, private parties, family gatherings, and group celebrations at VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/celebrations" },
};

const PARTY_HIGHLIGHTS = [
  {
    title: "Weekend Parties",
    cat: "weekend_party",
    image: "/images/celebration-party.jpg",
    desc: "Atmospheric twilight gatherings for friends, reunions, and relaxed weekend evenings with dedicated host coordination.",
  },
  {
    title: "Birthday Parties",
    cat: "birthday",
    image: "/images/banquet-hall.jpg",
    desc: "Memorable children's birthdays, surprise parties, and milestone birthday dinners customized to your guest count.",
  },
  {
    title: "Private Parties",
    cat: "general_event",
    image: "/images/dining-ambiance.jpg",
    desc: "Discreet, sophisticated lounge and banquet settings tailored for private dinners and achievement celebrations.",
  },
  {
    title: "Family Gatherings",
    cat: "general_event",
    image: "/images/resort-grounds.jpg",
    desc: "Warm, welcoming spaces designed for extended families to come together in comfort near Medical College, Fatehpur.",
  },
  {
    title: "Group Celebrations",
    cat: "weekend_party",
    image: "/images/pool-resort.jpg",
    desc: "Collegiate reunions, club socials, festive evenings, and farewell parties paired with customizable pool or room enquiries.",
  },
];

export default function CelebrationsPage() {
  const packages = getActiveEventPackages();
  const settings = getSiteSettings();

  const partyPackages = packages.filter((p) =>
    ["weekend_party", "birthday", "private_party", "family_function"].includes(
      p.category
    )
  );

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Evenings & Socials"
        title="Parties & Weekend Celebrations"
        subtitle="Elevate birthdays, weekend soirées, private parties, family gatherings, and group celebrations at VIRAAT HOTEL & RESTAURANT, Fatehpur."
        imageUrl="/images/celebration-party.jpg"
        imageAlt="Illustrative twilight weekend party celebration lounge"
        breadcrumbs={[{ label: "Celebrations" }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#party-form"
            className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409]"
          >
            <PartyPopper className="h-4 w-4" />
            <span>Request Party Reservation</span>
          </a>
          <a
            href={buildWhatsappUrl({
              phone: settings.whatsappNumber,
              category: "Birthday / Weekend Party Enquiry",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#FAF6F0]/35 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6F0] hover:border-[#C8A96A]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Party Desk</span>
          </a>
        </div>
      </PageBanner>

      {/* Five Celebration Formats */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="Celebration Formats"
          title="Every Gathering, Thoughtfully Hosted"
          description="Select your occasion style below and share your preferred dates and guest estimate. Official capacity and packages are managed by our hospitality team."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PARTY_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <TiltCard3D className="group flex flex-col border border-[#2A0810]/12 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#120407]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2.5 left-2.5">
                    <VisualCaptionBadge show />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A5E2A]">
                      0{idx + 1} · Celebration
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl text-[#2A0810]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5154]">
                      {item.desc}
                    </p>
                  </div>
                  <a
                    href="#party-form"
                    className="mt-5 inline-flex text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4A0E1C] hover:text-[#9C7E42]"
                  >
                    Reserve This Format →
                  </a>
                </div>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>

        {/* Configurable Party Packages */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Tailored Options"
            title="Party Packages"
            description="Official package pricing and guest capacities are confirmed directly via WhatsApp based on your date and guest count."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {partyPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col justify-between border border-[#2A0810]/14 bg-[#F2EBE0]/75 p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#2A0810]">
                      {pkg.name}
                    </h3>
                    <span className="border border-[#C8A96A]/50 bg-white px-3 py-1 text-xs font-medium text-[#2A0810]">
                      {formatINR(pkg.price, "Rate on Request")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#5E5154]">{pkg.description}</p>
                  <p className="mt-3 text-xs text-[#7A5E2A]">
                    Capacity: {pkg.capacityLabel || "Confirmed on enquiry"} · Space:{" "}
                    {pkg.venueArea || "Confirmed on enquiry"}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#5E5154]">
                    {(pkg.highlights || []).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7E42]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Party Reservation Form */}
      <section
        id="party-form"
        className="border-t border-[#2A0810]/12 bg-[#1C050B] py-20"
      >
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            eyebrow="Reserve Your Evening"
            title="Party Reservation Request"
            description="Submit your preferred date, party type, and expected guest count to receive a unique reservation enquiry ID."
            className="mb-10"
          />
          <Suspense fallback={<div className="p-8 text-center text-white">Loading form...</div>}>
            <EventEnquiryForm
              packages={partyPackages}
              defaultCategory="weekend_party"
              whatsappNumber={settings.whatsappNumber}
              heading="Party & Celebration Booking Form"
              subheading="Your selections will prepare a direct WhatsApp message so our hospitality desk can confirm availability and official package pricing."
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
