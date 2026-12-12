import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ImageReveal, RevealText } from "@/components/ui/Motion";
import { MandalaWatermark } from "@/components/ui/BotanicalDecor";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5E9] pt-6 pb-12 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 border-b border-[#DCE5D8]">
      {/* Subtle architectural watermark */}
      <MandalaWatermark className="pointer-events-none absolute -right-28 top-12 h-[460px] w-[460px] text-[#397A50]/8" />

      <Container className="relative">
        {/* Editorial Dateline Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5D8] pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#397A50]">
          <span>01 / Pure Ayurvedic Formulations</span>
          <span className="hidden sm:inline text-[#4A5D52]">
            Two Signature Blends &middot; Small-Batch Botanicals
          </span>
        </div>

        {/* Asymmetric 7 / 5 Editorial Composition */}
        <div className="mt-6 sm:mt-12 grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <RevealText delay={0}>
              <h1 className="font-display text-[2.1rem] min-[375px]:text-[2.5rem] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-semibold tracking-tight text-[#174D32] leading-[1.05]">
                Ancient Wisdom for Mindful Modern Wellness.
              </h1>
            </RevealText>

            {/* Flush-aligned editorial sub-block */}
            <RevealText delay={0.1} className="mt-6 sm:mt-10 max-w-2xl space-y-6 sm:space-y-7">
              <p className="text-base sm:text-lg text-[#4A5D52] leading-relaxed">
                KTG Veda brings classical Ayurvedic medicine and thoughtfully sourced botanical
                remedies into daily rituals—crafted in two focused formulations for balance,
                vitality, and natural restoration.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                <Button href="/shop" variant="primary" size="lg">
                  Explore Both Formulations
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-8 hover:decoration-[#174D32] transition-colors min-h-11 px-2"
                >
                  Know Our Story
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Minimal typographic provenance strip (no boxed cards) */}
              <div className="pt-6 border-t border-[#DCE5D8] flex flex-wrap items-baseline gap-x-8 gap-y-3 text-xs uppercase tracking-[0.16em] text-[#4A5D52]">
                <span>
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal mr-1.5">
                    100%
                  </strong>
                  Botanical Origin
                </span>
                <span>
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal mr-1.5">
                    Small Batch
                  </strong>
                  Carefully Crafted
                </span>
                <span>
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal mr-1.5">
                    Classical
                  </strong>
                  Vedic Heritage
                </span>
              </div>
            </RevealText>
          </div>

          {/* Right Staggered Portrait Stage */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              {/* Architectural offset backing frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] border border-[#DCE5D8] bg-[#E9F1E5]/55"
              />

              <ImageReveal immediate delay={0.05}>
                <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] border border-[#DCE5D8] bg-[#F8F5E9] shadow-md">
                  <Image
                    src="/images/hero-ayurveda-portrait.jpg"
                    alt="KTG Veda Ayurvedic amber apothecary bottles surrounded by fresh tulsi leaves, methi seeds, and botanical mortar"
                    fill
                    priority
                    fetchPriority="high"
                    quality={80}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 38vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </ImageReveal>

              {/* Grounded editorial figure caption */}
              <div className="relative mt-4 flex items-center justify-between gap-4 px-1 text-xs text-[#4A5D52]">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#174D32]">
                  Fig. 01 &mdash; Holistic Purity
                </span>
                <span className="text-right">Honest herbs, traditional preparation</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
