import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { FadeIn, ImageReveal } from "@/components/ui/Motion";

const AYURVEDA_PRINCIPLES = [
  "Rooted in classical Ayurvedic principles of balance (Vata, Pitta, Kapha)",
  "Thoughtfully sourced botanical herbs and seeds in small batches",
  "Clean, honest formulations without unnecessary synthetic fillers",
  "Designed to support mindful everyday blood-sugar wellness",
];

export default function About() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-[#F8F5E9] border-b border-[#DCE5D8]">
      <Container>
        {/* Top Magazine Pull-Quote Spanning 10 Columns */}
        <FadeIn className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
            04 / The Science &amp; Philosophy
          </p>
          <blockquote className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight text-[#174D32] leading-[1.1]">
            &ldquo;True everyday well-being grows from quiet, consistent rituals—never rushed,
            never artificial.&rdquo;
          </blockquote>
        </FadeIn>

        {/* Asymmetric Offset Lower Split */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-end">
          {/* Left Narrative & Open Typographic Index */}
          <FadeIn className="lg:col-span-5 lg:col-start-2 space-y-7">
            <p className="text-base text-[#4A5D52] leading-relaxed">
              At KTG Veda, we honor traditional Ayurvedic wisdom to craft pure botanical blends
              for modern daily routines—focused on integrity, transparency, and calm consistency.
            </p>

            <ol className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
              {AYURVEDA_PRINCIPLES.map((item, idx) => (
                <li key={item} className="py-3.5 flex items-baseline gap-4 text-sm text-[#15241C]">
                  <span className="font-display text-xs font-semibold text-[#397A50] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed text-[#4A5D52]">{item}</span>
                </li>
              ))}
            </ol>

            <div className="pt-2">
              <Button href="/about" variant="primary" size="lg">
                Read Our Story
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </FadeIn>

          {/* Right Wide Architectural Frame with Overlapping Editorial Note */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative">
              <ImageReveal>
                <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
                  <Image
                    src="/images/hero-ayurveda.jpg"
                    alt="Classical Ayurvedic herbs and botanical formulations by KTG Veda"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </ImageReveal>

              <div className="mt-4 sm:mt-0 sm:ml-auto sm:-mt-10 sm:mr-6 relative z-10 max-w-xs border border-[#DCE5D8] bg-white px-5 py-4 rounded-2xl shadow-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Ancient Wisdom
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#174D32]">
                  Mindful Balance for Modern Daily Routines
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
