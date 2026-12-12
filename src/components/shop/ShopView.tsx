"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Api } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { getProductPricing, isProductAvailable, type ProductDetail } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductGridSkeleton } from "@/components/ui/Skeleton";
import { ArrowRightIcon, StarIcon } from "@/components/ui/Icons";
import CenteredToast from "@/components/ui/CenteredToast";
import FaqSection from "@/components/home/FaqSection";

interface ProductsResponse {
  data?: {
    data?: ProductDetail[];
  };
}

interface CouponOffer {
  _id: string;
  code: string;
  discountType: "percentage" | "flat";
  discountValue: number;
}

interface OffersResponse {
  data?: {
    data?: CouponOffer[];
  };
}

export function ShopView() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<ProductDetail[]>([]);
  const [offer, setOffer] = useState<CouponOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [mobileCompareIdx, setMobileCompareIdx] = useState(0);
  const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);

  useEffect(() => {
    let active = true;

    const loadShop = async () => {
      try {
        setLoading(true);
        setError(null);
        const [prodRes, offerRes] = await Promise.all([
          Api<ProductsResponse>("get", "/products/public", undefined, { token: null }),
          Api<OffersResponse>("get", "/coupons/public", undefined, { token: null }).catch(
            () => null,
          ),
        ]);

        if (active) {
          setProducts(prodRes?.data?.data || []);
          setOffer(offerRes?.data?.data?.[0] || null);
        }
      } catch (err) {
        console.error("Failed to load shop products:", err);
        if (active) {
          setError("Unable to load products right now. Please try again.");
          setToast({ type: "error", message: "Unable to load products. Please try again." });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadShop();
    return () => {
      active = false;
    };
  }, []);

  async function handleQuickAdd(product: ProductDetail, goCheckout = false) {
    if (!isProductAvailable(product) || busyId) return;
    setBusyId(product._id);
    setToast(null);
    const res = await addToCart(product, 1);
    setBusyId(null);
    if (goCheckout && res.ok) {
      router.push("/checkout");
      return;
    }
    setToast({ type: res.ok ? "success" : "error", message: res.message });
  }

  async function handleAddBoth() {
    if (products.length < 2 || busyId) return;
    setBusyId("both");
    setToast(null);
    const r1 = await addToCart(products[0], 1);
    const r2 = await addToCart(products[1], 1);
    setBusyId(null);
    if (r1.ok && r2.ok) {
      setToast({ type: "success", message: "Both KTG Veda formulations added to your cart." });
    } else {
      setToast({ type: "error", message: r1.ok ? r2.message : r1.message });
    }
  }

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      {/* A. Editorial Showroom Opening */}
      <section className="bg-[#F8F5E9] pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#DCE5D8]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5D8] pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#397A50]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[#4A5D52]">
                <li>
                  <Link href="/" className="hover:text-[#174D32]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#174D32]">Shop</li>
              </ol>
            </nav>
            <span className="hidden sm:inline">Two Signature Formulations</span>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#174D32] leading-[1.06]">
                Depth over volume. Two blends crafted with purpose.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                Instead of a cluttered catalog of hundreds of bottles, KTG Veda focuses
                exclusively on two Ayurvedic formulations designed to support daily blood-sugar
                wellness.
              </p>
              {offer && (
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174D32]">
                  Active Offer: Use code <span className="underline">{offer.code}</span> for{" "}
                  {offer.discountType === "percentage"
                    ? `${offer.discountValue}% off`
                    : `₹${offer.discountValue} off`}
                </p>
              )}
            </div>
          </div>

          {/* Pre-Purchase Trust Bar */}
          <dl className="mt-10 pt-6 border-t border-[#DCE5D8] grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div>
              <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                Production
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#174D32]">
                Small-batch Ayurvedic craft
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                Ingredients
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#174D32]">
                Verified botanical herbs &amp; seeds
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                Dispatch
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#174D32]">
                1–2 days &middot; 3–7 day India delivery
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                Payment
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#174D32]">
                Secure Razorpay, UPI &amp; Cards
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* B. Flagship Two-Product Showroom */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          {loading ? (
            <ProductGridSkeleton count={2} />
          ) : error ? (
            <div className="mx-auto max-w-lg border border-red-200 bg-red-50 rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-red-700">{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="mx-auto max-w-lg border border-[#DCE5D8] bg-[#F8F5E9]/60 rounded-2xl p-10 text-center space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                No Products Available
              </h2>
              <p className="text-sm text-[#4A5D52]">
                Our wellness formulations are currently being updated. Please check back soon or
                contact our team for assistance.
              </p>
            </div>
          ) : (
            <div className="space-y-20 sm:space-y-28">
              {products.map((product, idx) => {
                const { sellingPrice, originalPrice, discountPercent } =
                  getProductPricing(product);
                const available = isProductAvailable(product);
                const rating = product.avgRating ?? product.rating;
                const isReversed = idx % 2 === 1;
                const herbs = (product.ingredientCards || []).slice(0, 4).map((c) => c.title);

                return (
                  <article
                    key={product._id}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 items-center"
                  >
                    {/* Specimen Stage (6 Cols, Full-Contain Image) */}
                    <div
                      className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <Link
                        href={`/shop/${product.slug}`}
                        className="group relative mx-auto block aspect-square w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]"
                      >
                        <Image
                          src={product.images?.[0] || "/images/hero-ayurveda.jpg"}
                          alt={product.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 44vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                        {discountPercent ? (
                          <span className="absolute top-5 left-5 rounded-full bg-[#174D32] px-3.5 py-1 text-xs font-semibold text-white">
                            {discountPercent}% OFF
                          </span>
                        ) : null}
                      </Link>
                    </div>

                    {/* Editorial Formulation Dossier (6 Cols) */}
                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#DCE5D8] pb-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                          Formulation 0{idx + 1}
                        </span>
                        {typeof rating === "number" && rating > 0 && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D32]">
                            <StarIcon className="h-3.5 w-3.5 text-[#C59B27]" />
                            {rating.toFixed(1)}
                            {typeof product.reviewCount === "number" &&
                              product.reviewCount > 0 && (
                                <span className="text-[#4A5D52]">({product.reviewCount})</span>
                              )}
                          </span>
                        )}
                      </div>

                      <Link href={`/shop/${product.slug}`} className="block group">
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32] group-hover:text-[#397A50] transition-colors">
                          {product.name}
                        </h2>
                      </Link>

                      {product.description && (
                        <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                          {product.description}
                        </p>
                      )}

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#DCE5D8] text-xs">
                        {herbs.length > 0 && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                              Key Botanicals
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-[#15241C]">
                              {herbs.join(" · ")}
                            </dd>
                          </div>
                        )}
                        {product.howToUse?.[0] && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.14em] text-[#397A50]">
                              Daily Ritual
                            </dt>
                            <dd className="mt-1 text-sm text-[#4A5D52]">
                              {product.howToUse[0]}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <div className="pt-4 border-t border-[#DCE5D8] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-3xl font-semibold text-[#174D32]">
                            ₹{sellingPrice.toLocaleString("en-IN")}
                          </span>
                          {originalPrice && (
                            <span className="text-base text-[#4A5D52] line-through">
                              ₹{originalPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            disabled={!available || busyId === product._id}
                            onClick={() => handleQuickAdd(product, true)}
                            className="rounded-full bg-[#174D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#113B26] transition disabled:opacity-50 cursor-pointer min-h-11"
                          >
                            {available ? "Buy Now" : "Out of Stock"}
                          </button>
                          <button
                            type="button"
                            disabled={!available || busyId === product._id}
                            onClick={() => handleQuickAdd(product, false)}
                            className="rounded-full border border-[#174D32] px-5 py-3 text-sm font-semibold text-[#174D32] hover:bg-[#E9F1E5] transition disabled:opacity-50 cursor-pointer min-h-11"
                          >
                            Add to Cart
                          </button>
                          <Link
                            href={`/shop/${product.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D32] underline decoration-[#DCE5D8] underline-offset-6 hover:decoration-[#174D32] min-h-11 px-1"
                          >
                            Full Details
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Guided Side-by-Side Comparison */}
              {products.length === 2 && (
                <div id="compare" className="pt-8 border-t border-[#DCE5D8]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                        Guided Comparison
                      </p>
                      <h2 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#174D32]">
                        Which Formulation Fits Your Routine?
                      </h2>
                    </div>

                    <div className="inline-flex sm:hidden rounded-full border border-[#DCE5D8] bg-[#F8F5E9] p-1">
                      {products.map((p, i) => (
                        <button
                          key={p._id}
                          type="button"
                          onClick={() => setMobileCompareIdx(i)}
                          className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                            mobileCompareIdx === i
                              ? "bg-[#174D32] text-white"
                              : "text-[#174D32]"
                          }`}
                        >
                          0{i + 1}. {p.name.split(" ").slice(0, 2).join(" ")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Desktop Matrix */}
                  <div className="hidden sm:grid grid-cols-12 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                    <div className="col-span-4 py-4 pr-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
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
                      Verified Botanicals
                    </div>
                    {products.map((p) => (
                      <div
                        key={`${p._id}-botanicals`}
                        className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] text-sm text-[#4A5D52]"
                      >
                        {(p.ingredientCards || []).length > 0
                          ? (p.ingredientCards || []).slice(0, 4).map((c) => c.title).join(", ")
                          : "Classical Ayurvedic blend"}
                      </div>
                    ))}

                    <div className="col-span-4 py-4 pr-6 text-sm font-medium text-[#174D32]">
                      Pack Size
                    </div>
                    {products.map((p) => (
                      <div
                        key={`${p._id}-weight`}
                        className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] text-sm text-[#4A5D52]"
                      >
                        {p.weight ? `${p.weight} ${p.weightUnit || "g"}` : "Standard apothecary jar"}
                      </div>
                    ))}

                    <div className="col-span-4 py-4 pr-6 text-sm font-medium text-[#174D32]">
                      Price
                    </div>
                    {products.map((p) => {
                      const { sellingPrice } = getProductPricing(p);
                      return (
                        <div
                          key={`${p._id}-cost`}
                          className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] flex items-center justify-between"
                        >
                          <span className="font-display text-xl font-semibold text-[#174D32]">
                            ₹{sellingPrice.toLocaleString("en-IN")}
                          </span>
                          <Link
                            href={`/shop/${p.slug}`}
                            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#397A50] hover:text-[#174D32]"
                          >
                            View &rarr;
                          </Link>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile Compact Comparison */}
                  <div className="sm:hidden border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                    {(() => {
                      const activeProduct = products[mobileCompareIdx] || products[0];
                      const { sellingPrice } = getProductPricing(activeProduct);
                      return (
                        <>
                          <div className="py-3.5 flex justify-between gap-4 text-sm">
                            <span className="font-medium text-[#174D32]">Botanicals</span>
                            <span className="text-right text-[#4A5D52]">
                              {(activeProduct.ingredientCards || [])
                                .slice(0, 3)
                                .map((c) => c.title)
                                .join(", ") || "Classical blend"}
                            </span>
                          </div>
                          <div className="py-3.5 flex justify-between gap-4 text-sm">
                            <span className="font-medium text-[#174D32]">Daily Fit</span>
                            <span className="text-right text-[#4A5D52]">
                              {activeProduct.howToUse?.[0] || "Daily Ayurvedic wellness"}
                            </span>
                          </div>
                          <div className="py-3.5 flex items-center justify-between text-sm">
                            <span className="font-display text-xl font-semibold text-[#174D32]">
                              ₹{sellingPrice.toLocaleString("en-IN")}
                            </span>
                            <Link
                              href={`/shop/${activeProduct.slug}`}
                              className="text-xs font-semibold uppercase tracking-wider text-[#174D32] underline"
                            >
                              Full Details &rarr;
                            </Link>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* C. Deep Forest Two-Product Routine Builder */}
      {products.length === 2 && (
        <section className="bg-[#174D32] text-white py-20 sm:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9F1E5]/75">
                  Morning &amp; Evening Synergy
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight">
                  Why Both Formulations Work Together.
                </h2>
                <p className="text-sm sm:text-base text-[#E9F1E5]/85 leading-relaxed max-w-2xl">
                  Many customers pair both KTG Veda blends across the day—using one to anchor
                  their morning routine and the other alongside evening meals for steady,
                  consistent botanical support.
                </p>
              </div>

              <div className="lg:col-span-5 lg:text-right space-y-4">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F5E9]">
                  Combined Routine: ₹
                  {(
                    getProductPricing(products[0]).sellingPrice +
                    getProductPricing(products[1]).sellingPrice
                  ).toLocaleString("en-IN")}
                </p>
                <div className="flex flex-col sm:flex-row lg:justify-end gap-3">
                  <button
                    type="button"
                    disabled={busyId === "both"}
                    onClick={handleAddBoth}
                    className="rounded-full bg-[#F8F5E9] px-7 py-3.5 text-sm font-semibold text-[#174D32] hover:bg-white transition cursor-pointer min-h-12"
                  >
                    {busyId === "both" ? "Adding Both..." : "Add Both Formulations to Cart"}
                  </button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* D. Need Help Choosing? */}
      <section className="bg-[#F8F5E9] py-14 sm:py-16 border-b border-[#DCE5D8]">
        <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
              Need Help Choosing Between the Two?
            </h2>
            <p className="text-sm sm:text-base text-[#4A5D52]">
              Write directly to our team for guidance on ingredients, packaging, or your daily
              routine.
            </p>
          </div>
          <Button href="/contact" variant="outline" size="lg" className="shrink-0">
            Speak With Our Team
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </Container>
      </section>

      {/* E. Store FAQ */}
      <FaqSection />
    </>
  );
}
