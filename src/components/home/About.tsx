"use client"

import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"

export default function About() {
  return (
    <section className="py-20 bg-[#F8F5E9]">
      <Container className="grid gap-12 lg:grid-cols-2 items-center">
        {/* Textual intro */}
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Our Story"
            title="About KTG Veda"
            description="Rooted in centuries‑old Ayurvedic tradition, KTG Veda crafts botanical blends that support daily blood‑sugar wellness. Our formulations are small‑batch, ethically sourced, and designed for modern lifestyles."
            align="left"
          />
          <p className="text-[#4A5D52] leading-relaxed max-w-prose">
            We believe true wellness emerges from the harmony of nature and science. Each product combines verified herbs, rigorous quality control, and a commitment to sustainability. Explore our journey and discover how ancient wisdom meets contemporary care.
          </p>
          <Button href="/about" variant="primary" size="lg">
            Read Our Story
          </Button>
        </div>
        {/* Botanical image */}
        <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/hero-ayurveda.jpg"
            alt="Botanical herbs and leaves representing Ayurvedic wellness"
            fill
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  )
}
