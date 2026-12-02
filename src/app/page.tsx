"use client"

import React, { Suspense, lazy } from "react"
import { HeroSection } from "@/components/home/HeroSection"
import ErrorBoundary from "@/components/ui/ErrorBoundary"
import Spinner from "@/components/ui/Spinner"

// Lazy‑load heavy sections (using the @ alias)
const FeaturedProducts = lazy(() => import("@/components/home/FeaturedProducts"))
const WhyChoose = lazy(() => import("@/components/home/WhyChoose"))
const About = lazy(() => import("@/components/home/About"))
const Ingredients = lazy(() => import("@/components/home/Ingredients"))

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
    </>
  )
}
