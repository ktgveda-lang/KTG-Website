import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, LeafIcon } from "@/components/ui/Icons";
import { FloatGentle, ImageReveal, RevealText } from "@/components/ui/Motion";
import { CornerBotanical, MandalaWatermark } from "@/components/ui/BotanicalDecor";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5E9] py-12 sm:py-16 lg:py-24">
      {/* Subtle botanical & mandala decorative motifs */}
      <MandalaWatermark className="absolute -right-24 -top-24 h-[420px] w-[420px] text-[#397A50]/10" />
      <CornerBotanical className="absolute -bottom-6 -left-6 h-44 w-44 text-[#397A50]/15" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <RevealText delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-[#E9F1E5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D32]">
                <LeafIcon className="h-3.5 w-3.5 text-[#397A50]" />
                <span>Pure Ayurvedic Formulations</span>
              </div>
            </RevealText>

            <RevealText delay={0.08}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#174D32] leading-[1.1]">
                Ancient Wisdom for Mindful Modern Wellness.
              </h1>
            </RevealText>

            <RevealText delay={0.14}>
              <p className="max-w-xl text-base sm:text-lg text-[#4A5D52] leading-relaxed">
                KTG Veda brings classical Ayurvedic medicine and thoughtfully sourced botanical remedies into daily rituals—crafted for balance, vitality, and natural restoration.
              </p>
            </RevealText>

            <RevealText delay={0.2}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Button href="/shop" variant="primary" size="lg">
                  Explore Products
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
                <Button href="/about" variant="outline" size="lg">
                  Know Our Story
                </Button>
              </div>
            </RevealText>

            <div className="pt-4 border-t border-[#DCE5D8] grid grid-cols-3 gap-4 max-w-md text-left">
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#174D32]">100%</p>
                <p className="text-xs text-[#4A5D52]">Botanical Origin</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#174D32]">Small Batch</p>
                <p className="text-xs text-[#4A5D52]">Carefully Crafted</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#174D32]">Classical</p>
                <p className="text-xs text-[#4A5D52]">Vedic Heritage</p>
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <ImageReveal immediate delay={0.05}>
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE5D8] bg-[#E9F1E5] shadow-lg">
                  <Image
                    src="/images/hero-ayurveda.jpg"
                    alt="KTG Veda Ayurvedic amber apothecary bottles surrounded by fresh tulsi leaves, turmeric roots, and botanical mortar"
                    fill
                    priority
                    fetchPriority="high"
                    quality={75}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ImageReveal>

              {/* Subtle floating botanical badge */}
              <FloatGentle className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6">
                <div className="rounded-2xl border border-[#DCE5D8] bg-white/95 backdrop-blur-sm px-5 py-3.5 shadow-sm flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32]">
                    <LeafIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#397A50]">
                      Holistic Purity
                    </p>
                    <p className="text-sm font-medium text-[#15241C]">
                      Honest herbs, traditional preparation
                    </p>
                  </div>
                </div>
              </FloatGentle>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
