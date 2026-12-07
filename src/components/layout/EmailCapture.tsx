"use client";
import { useEffect } from "react";

/**
 * The email bank: whenever a visitor types a valid email into any field on the site, it is saved, even if
 * they never press send. Whatever they typed next to it (name, phone, business) goes along too.
 * Sent with navigator.sendBeacon, so it never slows the page and still arrives when they leave.
 * Login forms (anything with a password field) are skipped: those are accounts, not leads.
 *
 * The same file is copied into Growth Studio's site; there `endpoint` points back at smemarket.ae.
 */
export default function EmailCapture({ endpoint = "/api/emails" }: { endpoint?: string }) {
  useEffect(() => {
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const sent = new Map<string, string>();

    const isEmailField = (el: unknown): el is HTMLInputElement =>
      el instanceof HTMLInputElement && (el.type === "email" || /email/i.test(`${el.name} ${el.id} ${el.autocomplete} ${el.placeholder}`));

    const fieldValue = (scope: Element | Document, test: (i: HTMLInputElement) => boolean) => {
      for (const i of scope.querySelectorAll("input")) if (i.type !== "hidden" && i.type !== "password" && test(i) && i.value.trim()) return i.value.trim().slice(0, 160);
      return undefined;
    };

    const send = (input: HTMLInputElement, submitted = false) => {
      const email = input.value.trim().toLowerCase();
      if (!EMAIL.test(email)) return;
      const scope: Element | Document = input.form || input.closest("[role=dialog], section") || document;
      if (scope.querySelector('input[type="password"], input[name*="password" i]')) return;
      const name = fieldValue(scope, (i) => /(^|\b)(full.?)?name\b/i.test(`${i.name} ${i.autocomplete} ${i.id}`) && !/business|company|user/i.test(`${i.name} ${i.id}`));
      const phone = fieldValue(scope, (i) => i.type === "tel" || /phone|mobile|whatsapp/i.test(`${i.name} ${i.id} ${i.autocomplete}`));
      const business = fieldValue(scope, (i) => /business|company|organi[sz]ation/i.test(`${i.name} ${i.id} ${i.autocomplete}`));
      const form = (input.form?.getAttribute("aria-label") || input.form?.id || input.form?.getAttribute("name") || document.title.split("|")[0]).trim().slice(0, 80);
      const payload = { email, name, phone, business, form, submitted, page: location.pathname, site: location.hostname };
      // send each address once per page, unless something new was typed beside it
      const key = JSON.stringify([email, name, phone, business, submitted]);
      if (sent.get(email + location.pathname) === key) return;
      sent.set(email + location.pathname, key);
      const body = JSON.stringify(payload);
      try {
        if (navigator.sendBeacon?.(endpoint, new Blob([body], { type: "text/plain" }))) return;
      } catch {}
      void fetch(endpoint, { method: "POST", body, keepalive: true, mode: "no-cors", headers: { "content-type": "text/plain" } }).catch(() => {});
    };

    // leaving an email field, or any field next to one, sends what's there
    const onLeave = (e: Event) => {
      const t = e.target as Element | null;
      if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement)) return;
      const scope: Element | Document = (t as HTMLInputElement).form || document;
      const field = isEmailField(t) ? t : [...scope.querySelectorAll("input")].find(isEmailField);
      if (field) send(field);
    };
    const onSubmit = (e: Event) => {
      const f = e.target as HTMLFormElement;
      const field = [...f.querySelectorAll("input")].find(isEmailField);
      if (field) send(field, true);
    };
    // typed but still in the box when the tab closes
    const onHide = () => {
      const a = document.activeElement;
      if (isEmailField(a)) send(a);
    };

    document.addEventListener("focusout", onLeave, true);
    document.addEventListener("change", onLeave, true);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("focusout", onLeave, true);
      document.removeEventListener("change", onLeave, true);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("pagehide", onHide);
    };
  }, [endpoint]);
  return null;
}
