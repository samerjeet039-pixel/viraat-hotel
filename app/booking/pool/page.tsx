import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getActivePoolData, getSiteSettings } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import { PoolBookingFlow } from "@/components/booking/PoolBookingFlow";

export const metadata: Metadata = {
  title: "Book Swimming Pool",
  description:
    "Choose your preferred swimming pool session and reserve directly via WhatsApp at VIRAAT HOTEL & RESTAURANT in Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/booking/pool" },
};

export default function PoolBookingPage() {
  const { slots, packages } = getActivePoolData();
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Pool Reservations"
        title="Book Swimming Pool Slot"
        subtitle="Select your preferred date, session slot, guest count, and package to open WhatsApp directly with your complete reservation message."
        imageUrl="/images/pool-resort.jpg"
        imageAlt="Illustrative resort swimming pool reservation"
        breadcrumbs={[
          { label: "Swimming Pool", href: "/swimming-pool" },
          { label: "Book Slot" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <Suspense
          fallback={
            <div className="border border-[#2A0810]/10 bg-white p-12 text-center text-sm text-[#5E5154]">
              Loading swimming pool slots...
            </div>
          }
        >
          <PoolBookingFlow
            slots={slots}
            packages={packages}
            whatsappNumber={settings.whatsappNumber}
          />
        </Suspense>
      </section>
    </div>
  );
}
