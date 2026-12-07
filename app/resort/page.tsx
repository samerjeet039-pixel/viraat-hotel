import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  ParallaxFrame,
  Reveal,
  SectionHeading,
  VisualCaptionBadge,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Resort Experience",
  description:
    "Unwind with resort hospitality, swimming pool sessions, serene outdoor settings, and event spaces at VIRAAT HOTEL & RESTAURANT in Fatehpur, UP.",
  alternates: { canonical: "/resort" },
};

export default function ResortPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Resort & Sanctuary"
        title="Resort Experience"
        subtitle="A tranquil escape along GT Road, Chitaura, Fatehpur — welcoming guests for leisure stays, swimming pool sessions, and family gatherings."
        imageUrl="/images/resort-grounds.jpg"
        imageAlt="Illustrative serene luxury resort courtyard gardens"
        breadcrumbs={[{ label: "Resort Experience" }]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Atmosphere"
            title={settings.resortHeadline}
            description={settings.resortDescription}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="group border border-[#2A0810]/12 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <ParallaxFrame
                  src="/images/resort-grounds.jpg"
                  alt="Illustrative resort outdoor lawn and walkways"
                  className="h-full w-full"
                  offset={24}
                />
                <div className="absolute bottom-3 left-3">
                  <VisualCaptionBadge show />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A5E2A]">
                  Outdoor Spaces
                </p>
                <h3 className="mt-1.5 font-serif text-3xl text-[#2A0810]">
                  Calm Grounds &amp; Open Air
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5E5154]">
                  Thoughtfully kept spaces designed for relaxed evenings, morning
                  walks, and sunlit or starlit family gatherings. Exact garden and
                  lawn dimensions can be configured directly by the hotel team.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="group border border-[#2A0810]/12 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <ParallaxFrame
                  src="/images/pool-resort.jpg"
                  alt="Illustrative swimming pool relaxation area"
                  className="h-full w-full"
                  offset={24}
                />
                <div className="absolute bottom-3 left-3">
                  <VisualCaptionBadge show />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A5E2A]">
                  Recreation
                </p>
                <h3 className="mt-1.5 font-serif text-3xl text-[#2A0810]">
                  Swimming Pool Leisure
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5E5154]">
                  Reserve dedicated swimming pool sessions for individuals,
                  families, or private groups with live slot management.
                </p>
                <Link
                  href="/swimming-pool"
                  className="mt-4 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#4A0E1C] hover:text-[#9C7E42]"
                >
                  <span>Explore Swimming Pool</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Confirmed Property Highlights */}
        <div className="mt-20 border border-[#2A0810]/12 bg-[#F2EBE0] p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#7A5E2A]">
              Property Highlights
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
              Hospitality &amp; Guest Comfort
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(settings.resortHighlights || []).map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 border border-[#2A0810]/10 bg-[#FAF6F0] p-5"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
                <span className="text-sm text-[#2A0810]">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 text-xs text-[#5E5154]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
            <span>
              We only list verified property highlights and never invent
              unconfirmed facilities. Contact our desk on WhatsApp for any
              specific facility questions prior to your visit.
            </span>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link
            href="/booking/room"
            className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0]"
          >
            <span>Book Your Stay</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
          </Link>
          <Link
            href="/booking/pool"
            className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A0810] hover:border-[#2A0810]"
          >
            <span>Reserve Swimming Pool</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
