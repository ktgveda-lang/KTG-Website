import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/Motion";

interface Principle {
  num: string;
  title: string;
  description: string;
}

const PRINCIPLES: Principle[] = [
  {
    num: "01",
    title: "Inspired by Traditional Ayurveda",
    description:
      "Rooted in time-tested botanical wisdom adapted for modern everyday wellness.",
  },
  {
    num: "02",
    title: "Quality-Focused Products",
    description:
      "Crafted with carefully selected herbs and consistent small-batch quality checks.",
  },
  {
    num: "03",
    title: "Everyday Wellness Approach",
    description:
      "Simple daily formulations designed to integrate seamlessly into your routine.",
  },
  {
    num: "04",
    title: "Customer-Centric Experience",
    description:
      "Transparent sourcing, reliable delivery, and attentive customer support.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative bg-[#174D32] py-20 sm:py-28 text-white">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Statement */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9F1E5]/80">
                03 / Why Choose KTG Veda
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
                Our Promise of Pure Wellness.
              </h2>
              <p className="max-w-md text-sm sm:text-base text-[#E9F1E5]/80 leading-relaxed">
                Honest Ayurvedic formulations crafted with care, clarity, and consistency—without
                excessive claims or unnecessary complexity.
              </p>
            </div>
          </div>

          {/* Right Borderless Numbered Ledger */}
          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
            {PRINCIPLES.map((item, idx) => (
              <FadeIn key={item.num} delay={idx * 0.06}>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-7 sm:py-9 items-baseline">
                  <span className="sm:col-span-2 font-display text-2xl sm:text-3xl font-semibold text-[#E9F1E5]/60">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#E9F1E5]/80 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
