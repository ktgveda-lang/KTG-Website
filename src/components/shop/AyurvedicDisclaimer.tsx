import { Container } from "@/components/ui/Container";

export function AyurvedicDisclaimer() {
  return (
    <section className="py-8 bg-[#F8F5E9] border-t border-[#DCE5D8]">
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCE5D8] bg-white px-6 py-4 text-xs text-[#4A5D52] leading-relaxed">
          <span className="font-semibold text-[#174D32]">Ayurvedic Wellness Note: </span>
          This product is an Ayurvedic wellness formulation and is not intended to diagnose, treat, cure, or prevent any disease. Results may vary from person to person. If you are pregnant, nursing, or taking prescription medication, please consult a qualified healthcare professional before use.
        </div>
      </Container>
    </section>
  );
}
