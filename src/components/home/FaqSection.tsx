"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getCmsPageBySlug } from "@/services/cms";
import { ArrowRightIcon } from "@/components/ui/Icons";

interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "How can I place an order on KTG Veda?",
    answer:
      "Visit our Products page or click Shop Now on either of our featured formulations, select your quantity, and proceed through our secure checkout.",
  },
  {
    question: "How long does shipping and delivery take?",
    answer:
      "Orders are typically dispatched within 1–2 business days. Standard delivery across India usually takes 3–7 business days depending on your location.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We support major UPI apps, debit/credit cards, net banking, and other secure online payment options available at checkout.",
  },
  {
    question: "Where can I find ingredient and product details?",
    answer:
      "Each product page lists verified formulation details, ingredients, and packaging information sourced directly from our catalog.",
  },
  {
    question: "How do I reach customer support?",
    answer:
      "You can reach our support team anytime through the Contact Us page for help with orders, delivery updates, or general product enquiries.",
  },
];

function parseCmsFaqs(html: string): FaqItem[] {
  if (typeof window === "undefined" || !html) return [];
  try {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const headings = Array.from(doc.querySelectorAll("h2, h3, h4, dt"));
    const items: FaqItem[] = [];
    for (const h of headings) {
      const q = h.textContent?.trim();
      const next = h.nextElementSibling;
      const a = next?.textContent?.trim();
      if (q && a) items.push({ question: q, answer: a });
    }
    return items;
  } catch {
    return [];
  }
}

export default function FaqSection() {
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    let active = true;

    getCmsPageBySlug("faq")
      .then((page) => {
        if (!active || !page?.content) return;
        const parsed = parseCmsFaqs(page.content);
        if (parsed.length > 0) {
          setFaqs(parsed);
        }
      })
      .catch(() => {
        // Keep default store FAQs if CMS FAQ page is not configured
      });

    return () => {
      active = false;
    };
  }, []);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="bg-white py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Index */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                08 / Clarity &amp; Support
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174D32]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                Answers to common questions about ordering, delivery, payments, and customer
                support.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-6 hover:decoration-[#174D32] transition-colors min-h-11"
                >
                  Contact our support team
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Borderless Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left font-display text-lg sm:text-xl font-semibold text-[#174D32] hover:text-[#397A50] transition-colors cursor-pointer min-h-11"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl font-normal text-[#397A50] leading-none"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-6 pr-8 text-sm sm:text-base text-[#4A5D52] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
