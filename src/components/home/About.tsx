"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { FadeIn, ImageReveal } from "@/components/ui/Motion";

export default function About() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container className="grid gap-10 lg:grid-cols-2 items-center">
        {/* Textual intro */}
        <FadeIn className="space-y-6">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="About KTG Veda"
            description="Rooted in classical Ayurvedic tradition, KTG Veda crafts botanical blends designed to support everyday blood-sugar wellness."
            align="left"
          />
          <p className="text-[#4A5D52] leading-relaxed max-w-prose">
            We believe mindful wellness begins with honest ingredients and time-honored preparation. Each small-batch formulation brings together verified herbs and seeds, bridging traditional Vedic knowledge with modern daily routines.
          </p>
          <div>
            <Button href="/about" variant="primary" size="lg">
              Read Our Story
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </FadeIn>

        {/* Botanical image */}
        <ImageReveal>
          <div className="group relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#DCE5D8] bg-[#E9F1E5] shadow-sm">
            <Image
              src="/images/hero-ayurveda.jpg"
              alt="Botanical herbs and leaves representing KTG Veda Ayurvedic wellness philosophy"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </ImageReveal>
      </Container>
    </section>
  );
}
