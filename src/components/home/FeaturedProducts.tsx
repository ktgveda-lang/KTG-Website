"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Api } from "@/lib/api";
import { getProductPricing, type ProductDetail } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TwoProductComparison } from "@/components/shop/TwoProductComparison";
import { ArrowRightIcon, StarIcon } from "@/components/ui/Icons";
import { ProductGridSkeleton } from "@/components/ui/Skeleton";

interface ProductsResponse {
  data?: {
    data?: ProductDetail[];
  };
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<ProductDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const featuredRes = await Api<ProductsResponse>("get", "/products/featured", undefined, {
          token: null,
        });
        let list = featuredRes?.data?.data || [];

        if (!list.length) {
          const publicRes = await Api<ProductsResponse>(
            "get",
            "/products/public?limit=2",
            undefined,
            { token: null },
          );
          list = publicRes?.data?.data || [];
        }

        if (active) {
          setProducts(list.slice(0, 2));
        }
      } catch {
        if (active) {
          setError("Unable to load featured products right now.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchFeaturedProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="featured-products" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-6 border-b border-[#DCE5D8] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow>Our Two Signature Formulations</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#174D32] leading-[1.08]">
              Two Focused Blends. Zero Clutter.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
              Instead of overwhelming you with dozens of overlapping bottles, KTG Veda crafts
              only two purposeful Ayurvedic formulations designed to support daily blood-sugar
              wellness.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="mt-12">
            <ProductGridSkeleton count={2} />
          </div>
        ) : error ? (
          <p className="mt-12 text-center text-sm text-red-600">{error}</p>
        ) : products.length === 0 ? (
          <p className="mt-12 text-center text-sm text-[#4A5D52]">
            No products are currently published. Check back soon.
          </p>
        ) : (
          <>
            <div className="mt-12 space-y-16 sm:space-y-24">
              {products.map((p, idx) => {
                const { sellingPrice, originalPrice } = getProductPricing(p);
                const rating = p.avgRating ?? p.rating;
                const isReversed = idx % 2 === 1;
                const herbs = (p.ingredientCards || []).slice(0, 3).map((c) => c.title);
                const imageSrc = p.images?.[0] || "/images/hero-ayurveda.jpg";

                return (
                  <article
                    key={p._id}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
                  >
                    <div
                      className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <Link
                        href={`/shop/${p.slug}`}
                        className="group relative mx-auto block aspect-square w-full max-w-xl overflow-hidden rounded-[2rem] bg-[#F8F5E9] border border-[#DCE5D8]"
                      >
                        <Image
                          src={imageSrc}
                          alt={p.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 46vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </Link>
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#DCE5D8] pb-3">
                        <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                          {p.productType || "Signature Formulation"}
                        </span>
                        {typeof rating === "number" && rating > 0 && (
                          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174D32]">
                            <StarIcon className="h-4 w-4 text-[#174D32]" />
                            {rating.toFixed(1)}
                            {typeof p.reviewCount === "number" && p.reviewCount > 0 && (
                              <span className="text-[#4A5D52]">({p.reviewCount})</span>
                            )}
                          </span>
                        )}
                      </div>

                      <Link href={`/shop/${p.slug}`} className="block group">
                        <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#174D32] group-hover:text-[#397A50] transition-colors leading-tight">
                          {p.name}
                        </h3>
                      </Link>

                      {p.description && (
                        <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                          {p.description}
                        </p>
                      )}

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DCE5D8]/80 text-xs">
                        {herbs.length > 0 && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                              Key Botanicals
                            </dt>
                            <dd className="mt-1 text-sm text-[#15241C] font-medium">
                              {herbs.join(" · ")}
                            </dd>
                          </div>
                        )}
                        {p.weight ? (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                              Net Quantity
                            </dt>
                            <dd className="mt-1 text-sm text-[#15241C] font-medium">
                              {p.weight} {p.weightUnit || "g"}
                            </dd>
                          </div>
                        ) : (
                          p.howToUse?.[0] && (
                            <div>
                              <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                                Daily Ritual
                              </dt>
                              <dd className="mt-1 text-sm text-[#15241C] line-clamp-2">
                                {p.howToUse[0]}
                              </dd>
                            </div>
                          )
                        )}
                      </dl>

                      <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE5D8]">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                            ₹{sellingPrice.toLocaleString("en-IN")}
                          </span>
                          {originalPrice && (
                            <span className="text-sm text-[#4A5D52] line-through">
                              ₹{originalPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <Button href={`/shop/${p.slug}`} variant="primary" size="md">
                            Shop Now
                            <ArrowRightIcon className="h-4 w-4" />
                          </Button>
                          <Link
                            href={`/shop/${p.slug}`}
                            className="inline-flex items-center min-h-11 px-2 text-sm font-semibold text-[#174D32] underline decoration-[#DCE5D8] underline-offset-6 hover:decoration-[#174D32] transition-colors"
                          >
                            Full Dossier
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <TwoProductComparison products={products} />
          </>
        )}
      </Container>
    </section>
  );
}
