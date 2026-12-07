import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getActiveRooms, getSiteSettings } from "@/lib/data";
import { PageBanner } from "@/components/layout/PageBanner";
import { RoomBookingFlow } from "@/components/booking/RoomBookingFlow";

export const metadata: Metadata = {
  title: "Book a Room",
  description:
    "Select your dates and book your stay directly via WhatsApp at VIRAAT HOTEL & RESTAURANT on GT Road, Chitaura, Fatehpur, Uttar Pradesh.",
  alternates: { canonical: "/booking/room" },
};

export default function RoomBookingPage() {
  const rooms = getActiveRooms();
  const settings = getSiteSettings();

  return (
    <div className="bg-[#FAF6F0]">
      <PageBanner
        eyebrow="Direct WhatsApp Reservations"
        title="Room Booking"
        subtitle="Select your check-in and check-out dates, arrival time, guest count, and room category to open WhatsApp directly with your complete booking message."
        imageUrl="/images/suite-deluxe.jpg"
        imageAlt="Illustrative luxury deluxe room interior"
        breadcrumbs={[
          { label: "Rooms & Suites", href: "/rooms" },
          { label: "Book a Room" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:px-10 lg:py-20">
        <Suspense
          fallback={
            <div className="border border-[#2A0810]/10 bg-white p-12 text-center text-sm text-[#5E5154]">
              Loading booking engine...
            </div>
          }
        >
          <RoomBookingFlow
            initialRooms={rooms}
            whatsappNumber={settings.whatsappNumber}
          />
        </Suspense>
      </section>
    </div>
  );
}
