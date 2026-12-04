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
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckCircleIcon, LeafIcon, StarIcon } from "@/components/ui/Icons";
import { ProductPurchaseBox } from "./ProductPurchaseBox";
import { ProductReviewsList } from "./ProductReviewsList";
import { AyurvedicDisclaimer } from "./AyurvedicDisclaimer";
import FaqSection from "@/components/home/FaqSection";

interface Props {
  product: ProductDetail;
  relatedProduct?: ProductDetail | null;
}

/**
 * Editorial Ayurvedic Apothecary layout for the first product.
 */
export function ProductDetailOne({ product, relatedProduct }: Props) {
  const images = product.images?.length ? product.images : ["/images/hero-ayurveda.jpg"];
  const [selectedImage, setSelectedImage] = useState(0);

  const { sellingPrice, originalPrice, discountPercent } = getProductPricing(product);
  const specs = getProductSpecifications(product);
  const rating = product.avgRating ?? product.rating;
  const hasRating = typeof rating === "number" && rating > 0;

  return (
    <div>
      {/* A. Editorial Cream Hero */}
      <section className="bg-[#F8F5E9] py-10 sm:py-16 border-b border-[#DCE5D8]">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-[#4A5D52]">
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

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE5D8] bg-white shadow-sm">
                <Image
                  src={images[selectedImage] || images[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {discountPercent ? (
                  <span className="absolute top-4 left-4 rounded-full bg-[#174D32] px-3.5 py-1 text-xs font-semibold text-white">
                    {discountPercent}% OFF
                  </span>
                ) : null}
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      className={`relative aspect-square overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                        selectedImage === idx
                          ? "border-[#174D32]"
                          : "border-[#DCE5D8] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Editorial Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-[#E9F1E5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D32]">
                <LeafIcon className="h-3.5 w-3.5 text-[#397A50]" />
                <span>{product.productType || "Ayurvedic Formulation"}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#174D32] leading-tight">
                  {product.name}
                </h1>
                {hasRating && (
                  <div className="flex items-center gap-2 text-sm font-medium text-[#174D32]">
                    <StarIcon className="h-4 w-4 text-[#C59B27]" />
                    <span>{rating.toFixed(1)}</span>
                    {typeof product.reviewCount === "number" && product.reviewCount > 0 && (
                      <span className="text-[#4A5D52]">({product.reviewCount} reviews)</span>
                    )}
                  </div>
                )}
              </div>

              {product.description && (
                <p className="text-base text-[#4A5D52] leading-relaxed">
                  {product.description}
                </p>
              )}

              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-display text-3xl font-semibold text-[#15241C]">
                  ₹{sellingPrice.toLocaleString("en-IN")}
                </span>
                {originalPrice && (
                  <span className="text-lg text-[#4A5D52] line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              <div className="pt-2 border-t border-[#DCE5D8]">
                <ProductPurchaseBox product={product} />
              </div>

              {product.whatsInBox && product.whatsInBox.length > 0 && (
                <div className="rounded-2xl border border-[#DCE5D8] bg-white p-5 space-y-2.5">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[#174D32]">
                    Package Highlights
                  </h2>
                  <ul className="space-y-1.5 text-sm text-[#4A5D52]">
                    {product.whatsInBox.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircleIcon className="h-4 w-4 text-[#397A50] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* B. Botanical Ingredients */}
      {product.ingredientCards && product.ingredientCards.length > 0 && (
        <section className="py-14 sm:py-16 bg-white">
          <Container>
            <SectionHeading
              eyebrow="Formulation"
              title={product.ingredientsTitle || "Key Botanical Ingredients"}
              align="center"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.ingredientCards.map((card) => {
                const cardImg =
                  card.icon && (card.icon.startsWith("/") || card.icon.startsWith("http"))
                    ? card.icon
                    : null;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-6 space-y-3"
                  >
                    {cardImg && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E9F1E5]">
                        <Image
                          src={cardImg}
                          alt={card.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <h3 className="font-display text-xl font-semibold text-[#174D32]">
                      {card.title}
                    </h3>
                    {card.text && (
                      <p className="text-sm text-[#4A5D52] leading-relaxed">{card.text}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* C. How to Use & Specifications */}
      {((product.howToUse && product.howToUse.length > 0) || specs.length > 0) && (
        <section className="py-14 sm:py-16 bg-[#F8F5E9]">
          <Container className="grid gap-10 lg:grid-cols-2">
            {product.howToUse && product.howToUse.length > 0 && (
              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-7 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  How to Use
                </h2>
                <ol className="space-y-4">
                  {product.howToUse.map((step, idx) => (
                    <li key={`${step}-${idx}`} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9F1E5] text-xs font-semibold text-[#174D32]">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-[#4A5D52] leading-relaxed pt-0.5">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {specs.length > 0 && (
              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-7 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  Product Specifications
                </h2>
                <dl className="divide-y divide-[#DCE5D8]">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="font-medium text-[#4A5D52]">{spec.label}</dt>
                      <dd className="font-semibold text-[#174D32] text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* D. Approved Reviews */}
      <ProductReviewsList productId={product._id} />

      {/* E. Frequently Asked Questions */}
      <FaqSection />

      {/* F. Ayurvedic Wellness Disclaimer */}
      <AyurvedicDisclaimer />

      {/* G. Related Product */}
      {relatedProduct && (
        <section className="py-14 sm:py-16 bg-[#E9F1E5]/60 border-t border-[#DCE5D8]">
          <Container>
            <div className="mx-auto max-w-4xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-8 grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8F5E9]">
                <Image
                  src={relatedProduct.images?.[0] || "/images/hero-ayurveda.jpg"}
                  alt={relatedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Pair With Your Routine
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  {relatedProduct.name}
                </h2>
                {relatedProduct.description && (
                  <p className="text-sm text-[#4A5D52] line-clamp-2">
                    {relatedProduct.description}
                  </p>
                )}
                <div className="pt-2">
                  <Button href={`/shop/${relatedProduct.slug}`} variant="primary" size="sm">
                    Explore {relatedProduct.name}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
