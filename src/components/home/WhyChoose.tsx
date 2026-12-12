import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EditorialLedger, type EditorialLedgerItem } from "@/components/ui/EditorialLedger";
const PRINCIPLES: EditorialLedgerItem[] = [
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
export default function WhyChoose() {
    return (<section className="relative bg-[#174D32] py-20 sm:py-28 text-white">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <SectionEyebrow darkTheme>Why Choose KTG Veda</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
                Our Promise of Pure Wellness.
              </h2>
              <p className="max-w-md text-sm sm:text-base text-[#E9F1E5]/80 leading-relaxed">
                Honest Ayurvedic formulations crafted with care, clarity, and consistency—without
                excessive claims or unnecessary complexity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EditorialLedger items={PRINCIPLES} darkTheme/>
          </div>
        </div>
      </Container>
    </section>);
}
