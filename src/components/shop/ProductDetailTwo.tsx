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

/**
 * Product 2 PDP: Immersive Cinema Stage & Expandable Botanical Synergy
 */
export function ProductDetailTwo({ product, relatedProduct }: Props) {
  const images = product.images?.length ? product.images : ["/images/hero-ayurveda.jpg"];
  const ingredients = product.ingredientCards || [];
  const [expandedHerbIdx, setExpandedHerbIdx] = useState<number | null>(0);

  const { sellingPrice, originalPrice, discountPercent } = getProductPricing(product);
  const specs = getProductSpecifications(product);
  const rating = product.avgRating ?? product.rating;
  const hasRating = typeof rating === "number" && rating > 0;

  return (
    <div className="pb-16 md:pb-0">
      {/* A. Full-Width Top Typographic Header + 8 / 4 Cinema Stage */}
      <section className="bg-[#174D32] text-white pt-8 pb-16 sm:pt-12 sm:pb-24">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-[#E9F1E5]/75">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/shop" className="hover:text-white">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-semibold">{product.name}</li>
            </ol>
          </nav>

          {/* Monumental Title Header Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-white/15 pb-8">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9F1E5]/80">
                {product.productType || "Signature Formulation 02"}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.06]">
                {product.name}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:text-right space-y-2">
              <div className="flex flex-wrap lg:justify-end items-baseline gap-3">
                <span className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  ₹{sellingPrice.toLocaleString("en-IN")}
                </span>
                {originalPrice && (
                  <span className="text-base text-[#E9F1E5]/60 line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
                {discountPercent ? (
                  <span className="rounded-full bg-[#F8F5E9] px-3 py-0.5 text-xs font-semibold text-[#174D32]">
                    Save {discountPercent}%
                  </span>
                ) : null}
              </div>

              {hasRating && (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9F1E5] underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  <StarIcon className="h-3.5 w-3.5 text-[#C59B27]" />
                  <span>{rating.toFixed(1)}</span>
                  {typeof product.reviewCount === "number" && product.reviewCount > 0 && (
                    <span className="text-white/75">({product.reviewCount} verified reviews)</span>
                  )}
                </a>
              )}
            </div>
          </div>

          {/* 8 / 4 Cinema Gallery + Elevated Purchase Dossier */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <ProductGalleryStage
                images={images}
                productName={product.name}
                discountPercent={discountPercent}
                video={product.video}
                mode="immersive-stage"
                darkTheme
              />
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {product.description && (
                <p className="text-sm sm:text-base text-[#E9F1E5]/90 leading-relaxed">
                  {product.description}
                </p>
              )}

              <ProductPurchaseBox product={product} darkTheme />
            </div>
          </div>
        </Container>
      </section>

      {/* B. Horizontal Provenance & Highlight Bar */}
      {(product.whatsInBox?.length || product.weight || product.countryOfOrigin) && (
        <section className="bg-[#E9F1E5] py-6 border-b border-[#DCE5D8]">
          <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs sm:text-sm font-medium text-[#174D32]">
            {product.weight && (
              <span>
                <strong className="uppercase tracking-wider text-[11px] text-[#397A50] mr-2">
                  Net Qty
                </strong>
                {product.weight} {product.weightUnit || "g"}
              </span>
            )}
            {product.countryOfOrigin && (
              <span>
                <strong className="uppercase tracking-wider text-[11px] text-[#397A50] mr-2">
                  Origin
                </strong>
                {product.countryOfOrigin}
              </span>
            )}
            {product.whatsInBox?.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </Container>
        </section>
      )}

      {/* C. Storytelling & Ritual Rhythm Band */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#DCE5D8]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                The Formulation Story
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#174D32] leading-[1.08]">
                Designed Around Daily Metabolic Rhythm.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-[#DCE5D8] pt-8 lg:border-t-0 lg:pt-0">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Morning
                </p>
                <p className="text-sm text-[#4A5D52] leading-relaxed">
                  Sets a calm botanical foundation before or alongside your first meal of the day.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Evening
                </p>
                <p className="text-sm text-[#4A5D52] leading-relaxed">
                  Complements mindful evening meals and gentle movement without harsh stimulants.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Consistency
                </p>
                <p className="text-sm text-[#4A5D52] leading-relaxed">
                  Crafted for steady, repeatable daily use rather than short-lived quick fixes.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* D. Expandable Botanical Synergy Ledger (Distinct from Product 1) */}
      {ingredients.length > 0 && (
        <section className="bg-[#F8F5E9] py-20 sm:py-28 border-b border-[#DCE5D8]">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                  Botanical Synergy
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
                  {product.ingredientsTitle || "Verified Ingredients"}
                </h2>
                <p className="text-sm text-[#4A5D52] leading-relaxed">
                  Expand each botanical below to inspect how traditional Ayurvedic herbs come
                  together in this formulation.
                </p>
              </div>

              <div className="lg:col-span-8 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                {ingredients.map((card, idx) => {
                  const isOpen = expandedHerbIdx === idx;
                  const cardImg =
                    card.icon && (card.icon.startsWith("/") || card.icon.startsWith("http"))
                      ? card.icon
                      : null;

                  return (
                    <div key={card.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedHerbIdx(isOpen ? null : idx)}
                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer min-h-11"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-display text-sm font-semibold text-[#397A50]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-xl sm:text-2xl font-semibold text-[#174D32]">
                            {card.title}
                          </span>
                        </div>
                        <span className="text-xl text-[#397A50] shrink-0">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 pl-8 sm:pl-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                          {cardImg && (
                            <div className="sm:col-span-4 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE5D8] bg-white">
                              <Image
                                src={cardImg}
                                alt={card.title}
                                fill
                                sizes="(max-width: 640px) 100vw, 200px"
                                className="object-contain p-2"
                              />
                            </div>
                          )}
                          {card.text && (
                            <p
                              className={`${
                                cardImg ? "sm:col-span-8" : "sm:col-span-12"
                              } text-sm sm:text-base text-[#4A5D52] leading-relaxed`}
                            >
                              {card.text}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* E. Architectural Usage Guide & Specifications */}
      {((product.howToUse && product.howToUse.length > 0) || specs.length > 0) && (
        <section className="bg-white py-20 sm:py-28">
          <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {specs.length > 0 && (
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                    Formulation Details
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#174D32]">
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

            {product.howToUse && product.howToUse.length > 0 && (
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                    Preparation &amp; Use
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#174D32]">
                    Daily Usage Guide
                  </h2>
                </div>
                <ol className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                  {product.howToUse.map((step, idx) => (
                    <li key={`${step}-${idx}`} className="py-5 flex items-baseline gap-5">
                      <span className="font-display text-lg font-semibold text-[#397A50] shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* F. Verified Customer Experience (Histogram + Filters + Spotlight) */}
      <ProductReviewsList productId={product._id} />

      {/* G. FAQ & Wellness Note */}
      <FaqSection />
      <AyurvedicDisclaimer />

      {/* H. Two-Product Wellness Routine Pairing */}
      {relatedProduct && (
        <TwoProductRoutine currentProduct={product} companionProduct={relatedProduct} />
      )}
    </div>
  );
}
