"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Api, ApiError } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import CenteredToast from "@/components/ui/CenteredToast";

const emailSchema = z.string().trim().email("Please enter a valid email address");

interface SubscribeResponse {
  data?: {
    message?: string;
  };
  message?: string;
}

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Please enter a valid email address";
      setStatus({ type: "error", text: msg });
      return;
    }

    try {
      setSubmitting(true);
      setStatus(null);
      setToast(null);

      const res = await Api<SubscribeResponse>(
        "post",
        "/newsletter/subscribe",
        { email: parsed.data },
        { token: null },
      );

      const successMessage =
        res?.data?.message ||
        res?.message ||
        "Subscribed! We will share Ayurvedic wellness updates with you.";

      setStatus({ type: "success", text: successMessage });
      setToast({ type: "success", message: successMessage });
      setEmail("");
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to subscribe right now. Please try again.";
      setStatus({ type: "error", text: message });
      setToast({ type: "error", message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <section className="bg-[#F8F5E9] py-14 sm:py-16 border-t border-[#DCE5D8]">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                09 / Wellness Journal
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#174D32]">
                Stay Connected with KTG Veda
              </h2>
              <p className="max-w-lg text-sm text-[#4A5D52] leading-relaxed">
                Receive mindful Ayurvedic lifestyle insights, seasonal updates, and store
                announcements directly in your inbox.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-b border-[#174D32]/30 pb-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status) setStatus(null);
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter subscription"
                  aria-invalid={status?.type === "error"}
                  disabled={submitting}
                  className="w-full bg-transparent px-1 py-2.5 text-sm sm:text-base text-[#174D32] placeholder:text-[#4A5D52]/70 outline-none min-h-11"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 rounded-full bg-[#174D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#397A50] transition disabled:opacity-60 min-h-11 cursor-pointer"
                >
                  {submitting ? "Subscribing..." : "Subscribe"}
                </button>
              </form>

              {status && (
                <p
                  role="status"
                  className={`mt-2.5 text-xs ${
                    status.type === "error" ? "text-red-700" : "text-[#174D32]"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
