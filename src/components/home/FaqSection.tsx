"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCmsPageBySlug } from "@/services/cms";
import { AyurvedicDivider, CornerBotanical } from "@/components/ui/BotanicalDecor";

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
    <section className="relative overflow-hidden py-16 sm:py-20 bg-[#F8F5E9]">
      <CornerBotanical className="absolute -left-6 bottom-6 h-40 w-40 text-[#397A50]/12" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Support & Information"
          title="Frequently Asked Questions"
          description="Answers to common questions about ordering, delivery, payments, and customer support."
          align="center"
        />
        <AyurvedicDivider className="mt-4" />

        <div className="mt-10 max-w-3xl mx-auto space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="rounded-2xl border border-[#DCE5D8] bg-white overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base sm:text-lg font-semibold text-[#174D32] hover:bg-[#F8F5E9]/50 transition cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32] text-lg leading-none"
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
                  className="px-6 pb-5 text-sm text-[#4A5D52] leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-[#4A5D52]">
          Have another question?{" "}
          <Link href="/contact" className="font-semibold text-[#174D32] underline underline-offset-4 hover:text-[#397A50]">
            Contact our support team
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
