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

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#DCE5D8] bg-[#174D32] px-6 py-12 sm:px-12 sm:py-14 text-center text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9F1E5]">
              Wellness Journal
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Stay Connected with KTG Veda
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#E9F1E5]/85 leading-relaxed">
              Receive mindful Ayurvedic lifestyle insights, seasonal updates, and store announcements directly in your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-md flex-col sm:flex-row gap-3"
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
                className="w-full rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/65 outline-none focus:border-[#E9F1E5] min-h-11"
              />
              <button
                type="submit"
                disabled={submitting}
                className="shrink-0 rounded-full bg-[#F8F5E9] px-6 py-3 text-sm font-semibold text-[#174D32] hover:bg-white transition disabled:opacity-60 min-h-11 cursor-pointer"
              >
                {submitting ? "Subscribing..." : "Subscribe"}
              </button>
            </form>

            {status && (
              <p
                role="status"
                className={`mt-3 text-xs ${
                  status.type === "error" ? "text-red-200" : "text-[#E9F1E5]"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
