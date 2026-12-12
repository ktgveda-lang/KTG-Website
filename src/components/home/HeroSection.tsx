import Image from "next/image";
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5D8] pb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#397A50]">
          <span>Pure Ayurvedic Formulations</span>
          <span className="hidden sm:inline text-[#4A5D52] font-medium">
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

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button href="/shop" variant="primary" size="lg" className="w-full sm:w-auto">
                  Explore Both Formulations
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
                <Button href="/about" variant="outline" size="lg" className="w-full sm:w-auto">
                  Know Our Story
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
              </div>

              {/* Minimal typographic provenance strip (no boxed cards) */}
              <div className="pt-6 border-t border-[#DCE5D8] grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-8 sm:gap-y-3 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#4A5D52]">
                <div className="flex flex-col sm:block">
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal sm:mr-1.5">
                    100%
                  </strong>
                  <span>Botanical Origin</span>
                </div>
                <div className="flex flex-col sm:block">
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal sm:mr-1.5">
                    Small Batch
                  </strong>
                  <span>Carefully Crafted</span>
                </div>
                <div className="flex flex-col sm:block">
                  <strong className="font-display text-base font-semibold text-[#174D32] normal-case tracking-normal sm:mr-1.5">
                    Classical
                  </strong>
                  <span>Vedic Heritage</span>
                </div>
              </div>
            </RevealText>
          </div>

          {/* Right Staggered Portrait Stage */}
          <div className="lg:col-span-5 flex flex-col lg:items-end">
            <div className="w-full mx-auto max-w-sm lg:mx-0 lg:max-w-[360px] xl:max-w-[390px]">
              <div className="relative">
                {/* Architectural offset backing frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-[#DCE5D8] bg-[#E9F1E5]/60"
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
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 384px, 390px"
                      className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageReveal>
              </div>

              {/* Grounded editorial figure caption with clean spacing */}
              <div className="mt-6 pt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-sm text-[#4A5D52]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#174D32]">
                  Holistic Purity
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
