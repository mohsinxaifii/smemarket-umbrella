import type { Metadata } from "next";
import Redirect from "@/components/ui/Redirect";

/** Brokerage is now part of Advisory. Cloudflare redirects this with a 301 (public/_redirects); this page covers everything else. */
export const metadata: Metadata = { title: "Advisory", robots: { index: false }, alternates: { canonical: "/advisory" } };

export default function BrokeragePage() {
  return <Redirect to="/advisory" />;
}
