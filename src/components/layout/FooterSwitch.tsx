"use client";
import { usePathname } from "next/navigation";
import { LandingFooter, isLanding } from "@/components/concepts/LandingChrome";

/** The site footer everywhere, except on stand-alone landing pages, which get one that never leaves the page. */
export default function FooterSwitch({ children }: { children: React.ReactNode }) {
  return isLanding(usePathname()) ? <LandingFooter /> : <>{children}</>;
}
