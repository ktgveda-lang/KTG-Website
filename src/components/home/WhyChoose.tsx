"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { StaggerGrid, StaggerItem } from "@/components/ui/Motion";
import { AyurvedicDivider, CornerBotanical } from "@/components/ui/BotanicalDecor";

interface CardProps {
  title: string;
  description: string;
}

function TrustCard({ title, description }: CardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#DCE5D8] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32]">
        <CheckCircleIcon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="font-display text-lg font-semibold text-[#174D32]">{title}</h3>
        <p className="mt-1.5 text-sm text-[#4A5D52] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function WhyChoose() {
  const cards: CardProps[] = [
    {
      title: "Inspired by Traditional Ayurveda",
      description: "Rooted in time-tested botanical wisdom adapted for modern everyday wellness.",
    },
    {
      title: "Quality-Focused Products",
      description: "Crafted with carefully selected herbs and consistent small-batch quality checks.",
    },
    {
      title: "Everyday Wellness Approach",
      description: "Simple daily formulations designed to integrate seamlessly into your routine.",
    },
    {
      title: "Customer-Centric Experience",
      description: "Transparent sourcing, reliable delivery, and attentive customer support.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-[#F8F5E9]">
      <CornerBotanical className="absolute -right-6 top-6 h-40 w-40 rotate-90 text-[#397A50]/12" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Why Choose KTG Veda"
          title="Our Promise of Pure Wellness"
          description="Honest Ayurvedic formulations crafted with care, clarity, and consistency."
          align="center"
        />
        <AyurvedicDivider className="mt-4" />
        <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <StaggerItem key={c.title}>
              <TrustCard {...c} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
