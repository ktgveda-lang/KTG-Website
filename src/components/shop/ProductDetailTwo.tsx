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


export function ProductDetailTwo({ product, relatedProduct }: Props) {
  const images = product.images?.length ? product.images : ["/images/hero-ayurveda.jpg"];
  const [selectedImage, setSelectedImage] = useState(0);

  const { sellingPrice, originalPrice, discountPercent } = getProductPricing(product);
  const specs = getProductSpecifications(product);
  const rating = product.avgRating ?? product.rating;
  const hasRating = typeof rating === "number" && rating > 0;

  return (
    <div>
      {/* A. Deep Green Botanical Hero (Info Left, Gallery Right) */}
      <section className="bg-[#174D32] text-white py-12 sm:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-[#E9F1E5]/80">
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

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
                <LeafIcon className="h-3.5 w-3.5" />
                <span>{product.productType || "Botanical Wellness"}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                  {product.name}
                </h1>
                {hasRating && (
                  <div className="flex items-center gap-2 text-sm font-medium text-[#E9F1E5]">
                    <StarIcon className="h-4 w-4 text-[#C59B27]" />
                    <span>{rating.toFixed(1)}</span>
                    {typeof product.reviewCount === "number" && product.reviewCount > 0 && (
                      <span className="text-white/75">({product.reviewCount} reviews)</span>
                    )}
                  </div>
                )}
              </div>

              {product.description && (
                <p className="text-base text-[#E9F1E5]/90 leading-relaxed">
                  {product.description}
                </p>
              )}

              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-white">
                  ₹{sellingPrice.toLocaleString("en-IN")}
                </span>
                {originalPrice && (
                  <span className="text-lg text-[#E9F1E5]/65 line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
                {discountPercent ? (
                  <span className="rounded-full bg-[#F8F5E9] px-3 py-0.5 text-xs font-semibold text-[#174D32]">
                    Save {discountPercent}%
                  </span>
                ) : null}
              </div>

              <div className="pt-2 border-t border-white/20">
                <ProductPurchaseBox product={product} darkTheme />
              </div>
            </div>

            {/* Right Framed Visual Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/20 bg-[#E9F1E5] shadow-lg">
                <Image
                  src={images[selectedImage] || images[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      className={`relative aspect-square overflow-hidden rounded-xl border-2 transition cursor-pointer ${selectedImage === idx
                          ? "border-[#F8F5E9]"
                          : "border-white/25 opacity-75 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} preview ${idx + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* B. Highlights & Quick Specs Strip */}
      {(product.whatsInBox?.length || product.weight || product.countryOfOrigin) && (
        <section className="bg-[#E9F1E5] py-8 border-b border-[#DCE5D8]">
          <Container className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#174D32]">
            {product.weight && (
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4 text-[#397A50]" />
                Net Quantity: {product.weight} {product.weightUnit || "g"}
              </span>
            )}
            {product.countryOfOrigin && (
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4 text-[#397A50]" />
                Origin: {product.countryOfOrigin}
              </span>
            )}
            {product.whatsInBox?.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4 text-[#397A50]" />
                {item}
              </span>
            ))}
          </Container>
        </section>
      )}

      {/* C. Botanical Ingredients & Usage / Specifications Split */}
      <section className="py-16 bg-[#F8F5E9]">
        <Container className="space-y-14">
          {product.ingredientCards && product.ingredientCards.length > 0 && (
            <div>
              <SectionHeading
                eyebrow="Botanical Profile"
                title={product.ingredientsTitle || "Verified Ingredients"}
                align="left"
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {product.ingredientCards.map((card) => {
                  const cardImg =
                    card.icon && (card.icon.startsWith("/") || card.icon.startsWith("http"))
                      ? card.icon
                      : null;
                  return (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-[#DCE5D8] bg-white p-6 space-y-3 shadow-xs"
                    >
                      {cardImg ? (
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E9F1E5]">
                          <Image
                            src={cardImg}
                            alt={card.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32]">
                          <LeafIcon className="h-4 w-4" />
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
            </div>
          )}

          {((product.howToUse && product.howToUse.length > 0) || specs.length > 0) && (
            <div className="grid gap-8 lg:grid-cols-12">
              {specs.length > 0 && (
                <div className="lg:col-span-5 rounded-2xl border border-[#DCE5D8] bg-white p-7 space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                    Specifications
                  </h2>
                  <div className="grid gap-3">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl bg-[#F8F5E9]/70 px-4 py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-[#4A5D52]">{spec.label}</span>
                        <span className="font-semibold text-[#174D32]">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.howToUse && product.howToUse.length > 0 && (
                <div className="lg:col-span-7 rounded-2xl border border-[#DCE5D8] bg-white p-7 space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                    Daily Usage Guide
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {product.howToUse.map((step, idx) => (
                      <div
                        key={`${step}-${idx}`}
                        className="rounded-xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-4 space-y-1.5"
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#397A50]">
                          Step {idx + 1}
                        </span>
                        <p className="text-sm text-[#4A5D52] leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* D. Approved Reviews */}
      <ProductReviewsList productId={product._id} />

      {/* E. Frequently Asked Questions */}
      <FaqSection />

      {/* F. Ayurvedic Wellness Disclaimer */}
      <AyurvedicDisclaimer />

      {/* G. Discover the Other KTG Veda Product */}
      {relatedProduct && (
        <section className="py-14 sm:py-16 bg-white border-t border-[#DCE5D8]">
          <Container>
            <div className="mx-auto max-w-4xl rounded-3xl border border-[#DCE5D8] bg-[#F8F5E9] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Also From KTG Veda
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
                    View {relatedProduct.name}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="w-full md:w-64 relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE5D8] bg-white shrink-0">
                <Image
                  src={relatedProduct.images?.[0] || "/images/hero-ayurveda.jpg"}
                  alt={relatedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
