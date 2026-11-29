"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircleIcon } from "@/components/ui/Icons";

interface CardProps {
  title: string;
  description: string;
}

function TrustCard({ title, description }: CardProps) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-lg border border-[#DCE5D8] bg-white">
      <CheckCircleIcon className="h-6 w-6 text-[#397A50] flex-shrink-0 mt-1" />
      <div>
        <h3 className="text-base font-medium text-[#174D32]">{title}</h3>
        <p className="mt-1 text-sm text-[#4A5D52]">{description}</p>
      </div>
    </div>
  );
}

export default function WhyChoose() {
  const cards: CardProps[] = [
    {
      title: "Inspired by Traditional Ayurveda",
      description: "Rooted in time‑tested botanical wisdom for modern wellness.",
    },
    {
      title: "Quality‑Focused Products",
      description: "Sourced from premium herbs, manufactured under strict GMP standards.",
    },
    {
      title: "Everyday Wellness Approach",
      description: "Simple daily blends that integrate seamlessly into daily routines.",
    },
    {
      title: "Customer‑Centric Experience",
      description: "Responsive support and transparent sourcing you can trust.",
    },
  ];

  return (
    <section className="py-16 bg-[#F8F5E9]">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Why Choose KTG Veda"
          title="Our Promise"
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <TrustCard key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
