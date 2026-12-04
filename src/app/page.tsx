import { HeroSection } from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChoose from "@/components/home/WhyChoose";
import About from "@/components/home/About";
import Ingredients from "@/components/home/Ingredients";
import Testimonials from "@/components/home/Testimonials";
import SpecialOffers from "@/components/home/SpecialOffers";
import FaqSection from "@/components/home/FaqSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import ErrorBoundary from "@/components/ui/ErrorBoundary";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load featured products.</p>}>
        <FeaturedProducts />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load trust cards.</p>}>
        <WhyChoose />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load about section.</p>}>
        <About />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load ingredients.</p>}>
        <Ingredients />
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <Testimonials />
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <SpecialOffers />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load FAQs.</p>}>
        <FaqSection />
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <NewsletterSection />
      </ErrorBoundary>
    </>
  );
}
