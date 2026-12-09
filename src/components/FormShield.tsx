"use client";

import { HONEYPOT_FIELD, STARTED_FIELD } from "@/lib/leadGuard";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
    __turnstileLoading?: Promise<void>;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!window.__turnstileLoading) {
    window.__turnstileLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Turnstile failed to load"));
      document.head.appendChild(s);
    });
  }
  return window.__turnstileLoading;
}

/**
 * Put inside every lead <form>. Adds:
 * - a hidden "company website" field people never see (bots fill it in and are dropped),
 * - the time the form appeared (forms sent within 3 seconds are bots),
 * - Cloudflare Turnstile, only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. It is invisible for most
 *   visitors and only asks for a click when the visitor looks automated.
 * postLead() reads these and /api/lead checks them.
 */
export default function FormShield() {
  const box = useRef<HTMLDivElement>(null);
  const started = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (started.current) started.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (!SITE_KEY || !box.current) return;
    const el = box.current;
    const form = el.closest("form");
    let widgetId: string | undefined;
    let cancelled = false;

    // Load Cloudflare's script only once someone starts filling in the form.
    const start = () => {
      loadTurnstile()
        .then(() => {
          if (cancelled || !window.turnstile || widgetId) return;
          widgetId = window.turnstile.render(el, { sitekey: SITE_KEY, appearance: "interaction-only", size: "flexible" });
        })
        .catch(() => {});
    };
    form?.addEventListener("focusin", start, { once: true });

    return () => {
      cancelled = true;
      form?.removeEventListener("focusin", start);
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" style={{ position: "absolute", left: -10000, top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Company website
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={started} type="hidden" name={STARTED_FIELD} defaultValue="" />
      {/* Turnstile box: a full-width last row, so it never takes a column of a one-line form. */}
      {SITE_KEY && <div ref={box} className="empty:hidden" style={{ gridColumn: "1 / -1", order: 99, width: "100%" }} />}
    </>
  );
}
