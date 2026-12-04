"use client";

import React, { Suspense, lazy } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import Spinner from "@/components/ui/Spinner";

const FeaturedProducts = lazy(() => import("@/components/home/FeaturedProducts"));
const WhyChoose = lazy(() => import("@/components/home/WhyChoose"));
const About = lazy(() => import("@/components/home/About"));
const Ingredients = lazy(() => import("@/components/home/Ingredients"));
const Testimonials = lazy(() => import("@/components/home/Testimonials"));
const SpecialOffers = lazy(() => import("@/components/home/SpecialOffers"));
const FaqSection = lazy(() => import("@/components/home/FaqSection"));
const NewsletterSection = lazy(() => import("@/components/home/NewsletterSection"));

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load featured products.</p>}>
        <Suspense fallback={<Spinner />}>
          <FeaturedProducts />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load trust cards.</p>}>
        <Suspense fallback={<Spinner />}>
          <WhyChoose />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load about section.</p>}>
        <Suspense fallback={<Spinner />}>
          <About />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load ingredients.</p>}>
        <Suspense fallback={<Spinner />}>
          <Ingredients />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <Testimonials />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <SpecialOffers />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<p className="text-center py-8 text-red-600">Failed to load FAQs.</p>}>
        <Suspense fallback={<Spinner />}>
          <FaqSection />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <NewsletterSection />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
