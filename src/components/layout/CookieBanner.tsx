"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";

const COOKIE_CONSENT_KEY = "ktg_veda_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        Promise.resolve().then(() => setVisible(true));
      }
    } catch {}
  }, []);

  const handleChoice = (choice: "necessary" | "all") => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#397A50]/40 bg-[#143B27]/95 backdrop-blur-md text-white shadow-2xl"
    >
      <Container className="py-3.5 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
          <p className="text-xs sm:text-sm text-[#E9F1E5] leading-relaxed">
            We use essential cookies for site functionality, and optional cookies for performance analytics and privacy-respecting marketing.{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-white underline underline-offset-2 hover:text-[#B7E4C7]"
            >
              Privacy Policy
            </Link>
          </p>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice("necessary")}
              className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white transition hover:bg-white/20 min-h-10 cursor-pointer"
            >
              Necessary Only
            </button>
            <button
              type="button"
              onClick={() => handleChoice("all")}
              className="rounded-xl bg-[#F8F5E9] px-4 py-2 text-xs sm:text-sm font-semibold text-[#174D32] transition hover:bg-white min-h-10 cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
