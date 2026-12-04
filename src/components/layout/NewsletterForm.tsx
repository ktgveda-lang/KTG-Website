"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Api, ApiError } from "@/lib/api";

const emailSchema = z.string().trim().email("Enter a valid email address");

interface SubscribeResponse {
  data?: {
    message?: string;
  };
  message?: string;
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setStatus({ type: "error", text: parsed.error.issues[0]?.message || "Invalid email" });
      return;
    }

    try {
      setSubmitting(true);
      setStatus(null);
      const res = await Api<SubscribeResponse>(
        "post",
        "/newsletter/subscribe",
        { email: parsed.data },
        { token: null },
      );
      const msg =
        res?.data?.message ||
        res?.message ||
        "Subscribed! We will share Ayurvedic wellness updates.";
      setStatus({ type: "success", text: msg });
      setEmail("");
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Unable to subscribe right now. Please try again.";
      setStatus({ type: "error", text: msg });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-3 max-w-md">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus(null);
          }}
          placeholder="e.g. name@example.in"
          aria-label="Email address for newsletter"
          aria-invalid={status?.type === "error"}
          disabled={submitting}
          className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-base sm:text-sm text-white placeholder:text-white/60 outline-none focus:border-[#E9F1E5] min-h-11"
        />
        <button
          type="submit"
          disabled={submitting}
          className="shrink-0 rounded-full bg-[#F8F5E9] px-5 py-2.5 text-sm font-semibold text-[#174D32] hover:bg-white transition disabled:opacity-60 min-h-11 cursor-pointer"
        >
          {submitting ? "Saving..." : "Subscribe"}
        </button>
      </form>
      {status && (
        <p
          className={`mt-1.5 text-xs ${
            status.type === "error" ? "text-red-300" : "text-[#E9F1E5]"
          }`}
        >
          {status.text}
        </p>
      )}
    </div>
  );
}
