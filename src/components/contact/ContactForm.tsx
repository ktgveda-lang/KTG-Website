"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { AuthButton } from "@/components/auth/AuthButton";
import { FormError } from "@/components/auth/FormError";
import { FormSuccessMessage } from "@/components/auth/FormSuccessMessage";
import {
  ENQUIRY_TYPES,
  submitContactEnquiry,
  type EnquiryType,
} from "@/services/contact";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Full name can only contain letters and spaces"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?|91[\s-]?|0)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number (e.g. +91 9876543210)",
    ),
  subject: z.string().trim().min(2, "Subject is required"),
  enquiryType: z.enum(ENQUIRY_TYPES),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

const filterNameInput = (val: string) => val.replace(/[^a-zA-Z\s.'-]/g, "");
const filterPhoneInput = (val: string) => {
  const cleaned = val.replace(/[^\d+]/g, "");
  return cleaned.startsWith("+")
    ? `+${cleaned.slice(1).replace(/\+/g, "")}`.slice(0, 16)
    : cleaned.replace(/\+/g, "").slice(0, 15);
};

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("General Enquiry");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSuccess("");
    setFieldErrors({});

    const parsed = contactSchema.safeParse({
      name,
      email,
      phone,
      subject,
      enquiryType,
      message,
    });

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? "");
        if (key && !errs[key]) errs[key] = issue.message;
      });
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactEnquiry(parsed.data);
      setSuccess(
        res?.message ||
          "Thank you for contacting KTG Veda. Our team will respond shortly.",
      );
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setEnquiryType("General Enquiry");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send your enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = (hasError?: boolean) =>
    `mt-2 w-full rounded-xl border bg-[#F8F5E9]/55 px-4 py-3 text-base text-[#15241C] placeholder:text-[#4A5D52]/65 outline-none transition focus:bg-white focus:border-[#397A50] min-h-12 ${
      hasError ? "border-red-400" : "border-[#DCE5D8]"
    }`;

  return (
    <div className="rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
        Send Us a Message
      </h2>
      <p className="mt-2 text-base text-[#4A5D52] leading-relaxed">
        Share your question or feedback and our Ayurvedic wellness team will get back to you.
      </p>

      <div className="mt-7 space-y-5">
        <FormError message={error} />
        <FormSuccessMessage message={success} />

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-base font-medium text-[#15241C]">
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(filterNameInput(e.target.value))}
                placeholder="e.g. Rajesh Sharma"
                aria-invalid={Boolean(fieldErrors.name)}
                className={inputClass(Boolean(fieldErrors.name))}
              />
              {fieldErrors.name && (
                <p className="mt-1.5 text-sm text-red-600">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-base font-medium text-[#15241C]">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. rajesh@example.in"
                aria-invalid={Boolean(fieldErrors.email)}
                className={inputClass(Boolean(fieldErrors.email))}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 text-sm text-red-600">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="phone" className="block text-base font-medium text-[#15241C]">
                Mobile Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(filterPhoneInput(e.target.value))}
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(fieldErrors.phone)}
                className={inputClass(Boolean(fieldErrors.phone))}
              />
              {fieldErrors.phone && (
                <p className="mt-1.5 text-sm text-red-600">{fieldErrors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="enquiryType" className="block text-base font-medium text-[#15241C]">
                Enquiry Type
              </label>
              <select
                id="enquiryType"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                className={inputClass(false)}
              >
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-base font-medium text-[#15241C]">
              Subject *
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Enquiry about Jamun Beej Churna"
              aria-invalid={Boolean(fieldErrors.subject)}
              className={inputClass(Boolean(fieldErrors.subject))}
            />
            {fieldErrors.subject && (
              <p className="mt-1.5 text-sm text-red-600">{fieldErrors.subject}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-base font-medium text-[#15241C]">
              Message *
            </label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your query about Ayurvedic churna, dosage, or order..."
              aria-invalid={Boolean(fieldErrors.message)}
              className={`mt-2 w-full rounded-xl border bg-[#F8F5E9]/55 px-4 py-3 text-base text-[#15241C] placeholder:text-[#4A5D52]/65 outline-none transition focus:bg-white focus:border-[#397A50] ${
                fieldErrors.message ? "border-red-400" : "border-[#DCE5D8]"
              }`}
            />
            {fieldErrors.message && (
              <p className="mt-1.5 text-sm text-red-600">{fieldErrors.message}</p>
            )}
          </div>

          <AuthButton
            loading={submitting}
            loadingText="Sending message..."
            className="text-base py-3.5 min-h-12"
          >
            Send Message
          </AuthButton>
        </form>
      </div>
    </div>
  );
}
