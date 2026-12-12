"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, StarIcon } from "@/components/ui/Icons";
import { ProductGridSkeleton } from "@/components/ui/Skeleton";

interface IngredientCard {
  title: string;
  text: string;
  icon?: string;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  images?: string[];
  ingredientCards?: IngredientCard[];
  howToUse?: string[];
  weight?: number;
  weightUnit?: string;
  price: number;
  finalPrice?: number;
  compareAtPrice?: number;
  avgRating?: number;
  rating?: number;
  reviewCount?: number;
}

interface ProductsResponse {
  data?: {
    data?: Product[];
  };
}

function getPricing(p: Product) {
  const sellingPrice =
    typeof p.finalPrice === "number" && p.finalPrice > 0 ? p.finalPrice : p.price;
  const originalPrice =
    typeof p.compareAtPrice === "number" && p.compareAtPrice > sellingPrice
      ? p.compareAtPrice
      : typeof p.finalPrice === "number" && p.finalPrice < p.price
        ? p.price
        : undefined;
  return { sellingPrice, originalPrice };
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCompareIdx, setSelectedCompareIdx] = useState(0);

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
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#DCE5D8] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
              02 / Our Two Signature Formulations
            </p>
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
            {/* Alternating Asymmetric Product Dossiers */}
            <div className="mt-12 space-y-16 sm:space-y-24">
              {products.map((p, idx) => {
                const { sellingPrice, originalPrice } = getPricing(p);
                const rating = p.avgRating ?? p.rating;
                const isReversed = idx % 2 === 1;
                const herbs = (p.ingredientCards || []).slice(0, 3).map((c) => c.title);
                const imageSrc = p.images?.[0] || "/images/hero-ayurveda.jpg";

                return (
                  <article
                    key={p._id}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
                  >
                    {/* Visual Stage (6 columns, 1:1 square fit) */}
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

                    {/* Editorial Dossier (6 columns) */}
                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#DCE5D8] pb-3">
                        <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                          Formulation 0{idx + 1}
                        </span>
                        {typeof rating === "number" && rating > 0 && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#174D32]">
                            <StarIcon className="h-3.5 w-3.5 text-[#174D32]" />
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

                      {/* Key Botanicals & Pack Spec */}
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

                      {/* Pricing & Actions */}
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

            {/* Interactive Two-Product Comparison Ledger (when both products exist) */}
            {products.length === 2 && (
              <div className="mt-16 sm:mt-20 border-t border-[#DCE5D8] pt-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                      Side-by-Side Comparison
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                      Understanding Both Formulations
                    </h3>
                  </div>
                  {/* Mobile toggle for focused comparison */}
                  <div className="inline-flex sm:hidden rounded-full border border-[#DCE5D8] bg-[#F8F5E9] p-1">
                    {products.map((p, i) => (
                      <button
                        key={p._id}
                        type="button"
                        onClick={() => setSelectedCompareIdx(i)}
                        className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          selectedCompareIdx === i
                            ? "bg-[#174D32] text-white"
                            : "text-[#174D32]"
                        }`}
                      >
                        0{i + 1}. {p.name.split(" ").slice(0, 2).join(" ")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desktop Hairline Comparison Matrix */}
                <div className="hidden sm:grid grid-cols-12 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                  <div className="col-span-4 py-4 pr-6 text-xs font-semibold uppercase tracking-[0.15em] text-[#4A5D52]">
                    Attribute
                  </div>
                  {products.map((p, i) => (
                    <div
                      key={p._id}
                      className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] font-display text-lg font-semibold text-[#174D32]"
                    >
                      0{i + 1}. {p.name}
                    </div>
                  ))}

                  <div className="col-span-4 py-4 pr-6 text-sm font-medium text-[#174D32]">
                    Primary Botanicals
                  </div>
                  {products.map((p) => (
                    <div
                      key={`${p._id}-herbs`}
                      className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] text-sm text-[#4A5D52]"
                    >
                      {(p.ingredientCards || []).length > 0
                        ? (p.ingredientCards || []).slice(0, 3).map((c) => c.title).join(", ")
                        : "Classical Ayurvedic blend"}
                    </div>
                  ))}

                  <div className="col-span-4 py-4 pr-6 text-sm font-medium text-[#174D32]">
                    Daily Routine Fit
                  </div>
                  {products.map((p) => (
                    <div
                      key={`${p._id}-use`}
                      className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] text-sm text-[#4A5D52]"
                    >
                      {p.howToUse?.[0] || "Designed for consistent daily Ayurvedic wellness."}
                    </div>
                  ))}

                  <div className="col-span-4 py-4 pr-6 text-sm font-medium text-[#174D32]">
                    Investment
                  </div>
                  {products.map((p) => {
                    const { sellingPrice } = getPricing(p);
                    return (
                      <div
                        key={`${p._id}-price`}
                        className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] flex items-center justify-between gap-3"
                      >
                        <span className="font-display text-xl font-semibold text-[#174D32]">
                          ₹{sellingPrice.toLocaleString("en-IN")}
                        </span>
                        <Link
                          href={`/shop/${p.slug}`}
                          className="text-xs font-semibold uppercase tracking-[0.14em] text-[#397A50] hover:text-[#174D32] transition-colors"
                        >
                          View &rarr;
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Single-Active Dossier Summary */}
                <div className="sm:hidden border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                  {(() => {
                    const activeProduct = products[selectedCompareIdx] || products[0];
                    const { sellingPrice } = getPricing(activeProduct);
                    return (
                      <>
                        <div className="py-3.5 flex justify-between gap-4 text-sm">
                          <span className="font-medium text-[#174D32]">Primary Botanicals</span>
                          <span className="text-right text-[#4A5D52]">
                            {(activeProduct.ingredientCards || []).length > 0
                              ? (activeProduct.ingredientCards || [])
                                  .slice(0, 3)
                                  .map((c) => c.title)
                                  .join(", ")
                              : "Classical blend"}
                          </span>
                        </div>
                        <div className="py-3.5 flex justify-between gap-4 text-sm">
                          <span className="font-medium text-[#174D32]">Daily Routine</span>
                          <span className="text-right text-[#4A5D52]">
                            {activeProduct.howToUse?.[0] || "Daily Ayurvedic wellness"}
                          </span>
                        </div>
                        <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                          <span className="font-display text-lg font-semibold text-[#174D32]">
                            ₹{sellingPrice.toLocaleString("en-IN")}
                          </span>
                          <Link
                            href={`/shop/${activeProduct.slug}`}
                            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174D32] underline underline-offset-4"
                          >
                            View Formulation &rarr;
                          </Link>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
