"use client";

import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { FloatingConcierge } from "./FloatingConcierge";
import { LuxuryIntroLoader } from "./LuxuryIntroLoader";
import type { SiteSettings } from "@/lib/types";

interface PublicShellProps {
  settings: SiteSettings | null;
  children: React.ReactNode;
}

export function PublicShell({ settings, children }: PublicShellProps) {
  return (
    <>
      <LuxuryIntroLoader customLogoUrl={settings?.customLogoUrl} />
      <SiteHeader
        customLogoUrl={settings?.customLogoUrl}
        phonePrimary={settings?.phonePrimary}
      />
      <main className="min-h-screen">{children}</main>
      <SiteFooter settings={settings} />
      <FloatingConcierge whatsappNumber={settings?.whatsappNumber} />
    </>
  );
}
