"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Sends the visitor on to `to` straight away, with a plain link in case scripts are off. */
export default function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => router.replace(to + location.search + location.hash), [router, to]);
  return (
    <section className="grid min-h-[60vh] place-items-center pt-24">
      <a href={to} className="text-[17px] font-semibold underline underline-offset-4">
        Continue to Advisory
      </a>
    </section>
  );
}
