import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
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
          <SectionEyebrow>The Science &amp; Philosophy</SectionEyebrow>
          <blockquote className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight text-[#174D32] leading-[1.1]">
            &ldquo;True everyday well-being grows from quiet, consistent rituals—never rushed,
            never artificial.&rdquo;
          </blockquote>
        </FadeIn>

        {/* Lower Split */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Narrative & Open Typographic Index (flush with max-w-7xl) */}
          <FadeIn className="lg:col-span-6 space-y-7">
            <p className="text-base text-[#4A5D52] leading-relaxed">
              At KTG Veda, we honor traditional Ayurvedic wisdom to craft pure botanical blends
              for modern daily routines—focused on integrity, transparency, and calm consistency.
            </p>

            <ul className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
              {AYURVEDA_PRINCIPLES.map((item) => (
                <li key={item} className="py-3.5 text-sm sm:text-base leading-relaxed text-[#4A5D52]">
                  {item}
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

          {/* Right Editorial Note Above Architectural Frame */}
          <div className="lg:col-span-6 space-y-5">
            <div className="border border-[#DCE5D8] bg-white px-6 py-4 rounded-2xl shadow-xs">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                Ancient Wisdom
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[#174D32]">
                Mindful Balance for Modern Daily Routines
              </p>
            </div>

            <ImageReveal>
              <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
                <Image
                  src="/images/hero-ayurveda.jpg"
                  alt="Classical Ayurvedic herbs and botanical formulations by KTG Veda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
