"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { FadeIn, ImageReveal } from "@/components/ui/Motion";
import {
  CornerBotanical,
  MandalaWatermark,
} from "@/components/ui/BotanicalDecor";

const AYURVEDA_PRINCIPLES = [
  "Rooted in classical Ayurvedic principles of Dosha balance (Vata, Pitta, Kapha)",
  "Thoughtfully sourced botanical herbs and seeds in small batches",
  "Clean, honest formulations without unnecessary synthetic fillers",
  "Designed to support mindful everyday blood-sugar wellness",
];

export default function About() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-y border-[#DCE5D8]/70">
      <MandalaWatermark className="absolute -left-32 top-1/2 -translate-y-1/2 h-[420px] w-[420px] text-[#B89242]/15" />
      <CornerBotanical className="absolute right-0 top-4 h-44 w-44 text-[#397A50]/15" />

      <Container className="relative grid gap-12 lg:grid-cols-12 items-center">
        {/* Circular Ayurvedic Visual */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <ImageReveal className="h-full w-full">
              <div className="group relative h-full w-full rounded-full overflow-hidden border-4 border-[#E9F1E5] ring-1 ring-[#B89242]/40 bg-[#E9F1E5] shadow-md">
                <Image
                  src="/images/hero-ayurveda.jpg"
                  alt="Classical Ayurvedic herbs and botanical formulations by KTG Veda"
                  fill
                  sizes="(max-width: 1024px) 320px, 384px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </ImageReveal>
          </div>
        </div>

        {/* Textual intro */}
        <FadeIn className="lg:col-span-7 space-y-6">
          <SectionHeading
            eyebrow="The Science of Ayurveda"
            title="Ancient Wisdom for Mindful Balance"
            description="Ayurveda teaches that true everyday well-being grows from harmony. At KTG Veda, we honor the principles of Dosha balance to craft pure botanical blends for modern daily routines."
            align="left"
          />

          <ul className="space-y-2.5">
            {AYURVEDA_PRINCIPLES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A5D52]">
                <CheckCircleIcon className="h-5 w-5 text-[#397A50] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button href="/about" variant="primary" size="lg">
              Read Our Story
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
