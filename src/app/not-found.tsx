import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, LeafIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#F8F5E9] py-16">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-[#DCE5D8] bg-white p-8 sm:p-12 text-center shadow-sm">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9F1E5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#174D32]">
            <LeafIcon className="h-3.5 w-3.5 text-[#397A50]" />
            <span>Error 404</span>
          </span>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#174D32]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4A5D52] leading-relaxed">
            The page you are looking for may have been moved, renamed, or is no longer available.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href="/" variant="primary" size="md">
              Back to Home
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="/products" variant="outline" size="md">
              Explore Products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
