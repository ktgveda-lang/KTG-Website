"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getProductPricing,
  getProductSpecifications,
  type ProductDetail,
} from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { StarIcon } from "@/components/ui/Icons";
import { ProductGalleryStage } from "./ProductGalleryStage";
import { ProductPurchaseBox } from "./ProductPurchaseBox";
import { ProductReviewsList } from "./ProductReviewsList";
import { TwoProductRoutine } from "./TwoProductRoutine";
import { AyurvedicDisclaimer } from "./AyurvedicDisclaimer";
import FaqSection from "@/components/home/FaqSection";

interface Props {
  product: ProductDetail;
  relatedProduct?: ProductDetail | null;
}

const RITUAL_PHASES = ["Morning", "Midday / Mealtime", "Evening", "Consistency"];

/**
 * Product 1 PDP: Sticky Editorial Apothecary Layout
 */
export function ProductDetailOne({ product, relatedProduct }: Props) {
  const images = product.images?.length ? product.images : ["/images/hero-ayurveda.jpg"];
  const ingredients = product.ingredientCards || [];
  const [activeHerbIdx, setActiveHerbIdx] = useState(0);

  const { sellingPrice, originalPrice, discountPercent } = getProductPricing(product);
  const specs = getProductSpecifications(product);
  const rating = product.avgRating ?? product.rating;
  const hasRating = typeof rating === "number" && rating > 0;

  const activeHerb = ingredients[activeHerbIdx] || ingredients[0];
  const activeHerbImg =
    activeHerb?.icon && (activeHerb.icon.startsWith("/") || activeHerb.icon.startsWith("http"))
      ? activeHerb.icon
      : "/images/hero-ayurveda.jpg";

  return (
    <div className="pb-16 md:pb-0">
      {/* A. Asymmetric 7 / 5 Sticky-Info Editorial Hero */}
      <section className="bg-[#F8F5E9] pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#DCE5D8]">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-[#4A5D52]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#174D32]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/shop" className="hover:text-[#174D32]">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#174D32] font-semibold">{product.name}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            {/* Left 7-Col Scroll-Paced Gallery Stage */}
            <div className="lg:col-span-7">
              <ProductGalleryStage
                images={images}
                productName={product.name}
                discountPercent={discountPercent}
                video={product.video}
                mode="editorial-scroll"
              />
            </div>

            {/* Right 5-Col Sticky Purchase & Editorial Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-3 border-b border-[#DCE5D8] pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                  {product.productType || "Signature Formulation 01"}
                </p>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#174D32] leading-[1.08]">
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl font-semibold text-[#15241C]">
                      ₹{sellingPrice.toLocaleString("en-IN")}
                    </span>
                    {originalPrice && (
                      <span className="text-base text-[#4A5D52] line-through">
                        ₹{originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  {hasRating && (
                    <a
                      href="#reviews"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D32] underline decoration-[#DCE5D8] underline-offset-4 hover:decoration-[#174D32]"
                    >
                      <StarIcon className="h-3.5 w-3.5 text-[#C59B27]" />
                      <span>{rating.toFixed(1)}</span>
                      {typeof product.reviewCount === "number" && product.reviewCount > 0 && (
                        <span className="text-[#4A5D52]">({product.reviewCount} reviews)</span>
                      )}
                    </a>
                  )}
                </div>
              </div>

              {product.description && (
                <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                  {product.description}
                </p>
              )}

              <ProductPurchaseBox product={product} />

              {/* Open Hairline Package Highlights (No Boxed Card) */}
              {product.whatsInBox && product.whatsInBox.length > 0 && (
                <div className="pt-2 space-y-2.5">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                    Inside This Formulation
                  </h2>
                  <ul className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8] text-xs sm:text-sm text-[#4A5D52]">
                    {product.whatsInBox.map((item) => (
                      <li key={item} className="py-2.5 flex items-center justify-between gap-3">
                        <span>{item}</span>
                        <span className="text-[#397A50] font-semibold">&mdash;</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* B. Editorial Section Jump Bar */}
      <nav
        aria-label="Product sections"
        className="hidden md:block border-b border-[#DCE5D8] bg-white/95 backdrop-blur-sm sticky top-16 sm:top-20 z-30"
      >
        <Container>
          <div className="flex items-center gap-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4A5D52]">
            <a href="#story" className="hover:text-[#174D32] transition-colors">
              Why It Exists
            </a>
            {ingredients.length > 0 && (
              <a href="#botanicals" className="hover:text-[#174D32] transition-colors">
                Botanicals
              </a>
            )}
            {(product.howToUse?.length || specs.length) ? (
              <a href="#ritual" className="hover:text-[#174D32] transition-colors">
                Daily Ritual &amp; Specs
              </a>
            ) : null}
            <a href="#reviews" className="hover:text-[#174D32] transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#174D32] transition-colors">
              FAQ
            </a>
          </div>
        </Container>
      </nav>

      {/* C. Deep Forest Formulation Story Band */}
      <section id="story" className="bg-[#174D32] text-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9F1E5]/75">
                Formulation Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08]">
                Crafted for Steady, Mindful Daily Balance.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/15 pt-8 lg:border-t-0 lg:pt-0">
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-semibold text-[#F8F5E9]">
                  Why This Blend Exists
                </h3>
                <p className="text-sm text-[#E9F1E5]/85 leading-relaxed">
                  Modern routines often disrupt metabolic rhythm. This small-batch blend brings
                  together time-honored Ayurvedic botanicals without synthetic fillers or
                  artificial flavoring.
                </p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-semibold text-[#F8F5E9]">
                  Who It Is Crafted For
                </h3>
                <p className="text-sm text-[#E9F1E5]/85 leading-relaxed">
                  Ideal for adults seeking a grounded, plant-based daily ritual alongside
                  balanced nutrition, regular movement, and mindful lifestyle habits.
                </p>
              </div>
              <div className="space-y-2.5 sm:col-span-2 border-t border-white/15 pt-6">
                <h3 className="font-display text-xl font-semibold text-[#F8F5E9]">
                  Classical Wisdom Meets Honest Sourcing
                </h3>
                <p className="text-sm text-[#E9F1E5]/85 leading-relaxed max-w-2xl">
                  Every batch is prepared with verified botanicals—honoring traditional
                  Ayurvedic preparation while keeping ingredient transparency front and center.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* D. Interactive Botanical Specimen Explorer (Zero 3-Col Card Grids) */}
      {ingredients.length > 0 && (
        <section id="botanicals" className="bg-white py-20 sm:py-28">
          <Container>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                Botanical Transparency
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#174D32]">
                {product.ingredientsTitle || "Active Botanical Profile"}
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
              {/* Left Active Specimen */}
              <div className="lg:col-span-5">
                <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
                  <Image
                    src={activeHerbImg}
                    alt={activeHerb?.title || product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-contain p-3"
                  />
                </div>
                {activeHerb && (
                  <div className="mt-5 space-y-2">
                    <div className="flex items-baseline justify-between border-b border-[#DCE5D8] pb-3">
                      <h3 className="font-display text-2xl font-semibold text-[#174D32]">
                        {activeHerb.title}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                        0{activeHerbIdx + 1} / 0{ingredients.length}
                      </span>
                    </div>
                    {activeHerb.text && (
                      <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                        {activeHerb.text}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Right Interactive Herb Ledger */}
              <div className="lg:col-span-7 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                {ingredients.map((card, idx) => {
                  const selected = idx === activeHerbIdx;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => setActiveHerbIdx(idx)}
                      onMouseEnter={() => setActiveHerbIdx(idx)}
                      className={`w-full text-left py-5 px-4 sm:px-6 transition-colors flex items-start justify-between gap-4 cursor-pointer min-h-11 ${
                        selected ? "bg-[#F8F5E9]" : "bg-white hover:bg-[#F8F5E9]/50"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-sm font-semibold text-[#397A50] shrink-0">
                          0{idx + 1}
                        </span>
                        <div>
                          <span className="block font-display text-xl sm:text-2xl font-semibold text-[#174D32]">
                            {card.title}
                          </span>
                          {card.text && (
                            <span className="mt-1 block text-xs sm:text-sm text-[#4A5D52] leading-relaxed">
                              {card.text}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 text-sm font-semibold shrink-0 ${
                          selected ? "text-[#174D32]" : "text-[#4A5D52]/40"
                        }`}
                      >
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* E. Daily Ritual Timeline & Borderless Specifications */}
      {((product.howToUse && product.howToUse.length > 0) || specs.length > 0) && (
        <section id="ritual" className="bg-[#F8F5E9] py-20 sm:py-28 border-t border-[#DCE5D8]">
          <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {product.howToUse && product.howToUse.length > 0 && (
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                    Daily Integration
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
                    Your Daily Ritual
                  </h2>
                </div>

                <ol className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                  {product.howToUse.map((step, idx) => (
                    <li
                      key={`${step}-${idx}`}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <span className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                        0{idx + 1} &middot; {RITUAL_PHASES[idx] || "Daily Step"}
                      </span>
                      <p className="sm:col-span-8 text-sm sm:text-base text-[#15241C] leading-relaxed">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {specs.length > 0 && (
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                    Technical Sheet
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
                    Specifications
                  </h2>
                </div>

                <dl className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-4 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#4A5D52]">{spec.label}</dt>
                      <dd className="font-semibold text-[#174D32] text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* F. Verified Customer Experience (Histogram + Filters + Spotlight) */}
      <ProductReviewsList productId={product._id} />

      {/* G. FAQ & Wellness Note */}
      <div id="faq">
        <FaqSection />
      </div>
      <AyurvedicDisclaimer />

      {/* H. Two-Product Wellness Routine Pairing */}
      {relatedProduct && (
        <TwoProductRoutine currentProduct={product} companionProduct={relatedProduct} />
      )}
    </div>
  );
}
