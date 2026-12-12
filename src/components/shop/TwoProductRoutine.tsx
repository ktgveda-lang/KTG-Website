"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { getProductPricing, isProductAvailable, type ProductDetail } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import CenteredToast from "@/components/ui/CenteredToast";

interface TwoProductRoutineProps {
  currentProduct: ProductDetail;
  companionProduct: ProductDetail;
}

export function TwoProductRoutine({
  currentProduct,
  companionProduct,
}: TwoProductRoutineProps) {
  const { addToCart } = useCart();
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const currentPricing = getProductPricing(currentProduct);
  const companionPricing = getProductPricing(companionProduct);
  const combinedTotal = currentPricing.sellingPrice + companionPricing.sellingPrice;
  const bothAvailable =
    isProductAvailable(currentProduct) && isProductAvailable(companionProduct);

  async function handleAddBoth() {
    if (!bothAvailable || busy) return;
    setBusy(true);
    setToast(null);
    const first = await addToCart(currentProduct, 1);
    const second = await addToCart(companionProduct, 1);
    setBusy(false);

    if (first.ok && second.ok) {
      setToast({
        type: "success",
        message: "Both KTG Veda formulations added to your cart.",
      });
    } else {
      setToast({
        type: "error",
        message: first.ok ? second.message : first.message,
      });
    }
  }

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <section className="py-20 sm:py-28 bg-[#F8F5E9] border-t border-[#DCE5D8]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            {/* Left Educational Routine Context */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                  The Complete Two-Product Routine
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32] leading-tight">
                  Why Both Formulations Work Better Together
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                KTG Veda crafts only two focused blood-sugar wellness blends—each designed around
                complementary classical herbs so you can build a steady morning-to-evening
                botanical routine without overlapping fillers.
              </p>

              {/* Hairline Comparison of Both */}
              <div className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8] text-sm">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-[#174D32]">{currentProduct.name}</span>
                  <span className="text-[#4A5D52]">
                    ₹{currentPricing.sellingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-[#174D32]">{companionProduct.name}</span>
                  <span className="text-[#4A5D52]">
                    ₹{companionPricing.sellingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="font-semibold uppercase tracking-wider text-xs text-[#397A50]">
                    Complete Daily Routine (Both)
                  </span>
                  <span className="font-display text-xl font-semibold text-[#174D32]">
                    ₹{combinedTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {bothAvailable && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleAddBoth}
                    className="rounded-full bg-[#174D32] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#113B26] transition disabled:opacity-50 cursor-pointer min-h-12"
                  >
                    {busy ? "Adding Routine..." : "Quick Add Both to Cart"}
                  </button>
                )}
                <Link
                  href={`/shop/${companionProduct.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-6 hover:decoration-[#174D32] transition-colors min-h-11"
                >
                  Explore {companionProduct.name}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Companion Product Visual Stage */}
            <div className="lg:col-span-6">
              <Link
                href={`/shop/${companionProduct.slug}`}
                className="group mx-auto block max-w-lg overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-white"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#E9F1E5]">
                  <Image
                    src={companionProduct.images?.[0] || "/images/hero-ayurveda.jpg"}
                    alt={companionProduct.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 sm:p-7 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                      Companion Formulation
                    </p>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#174D32] truncate">
                      {companionProduct.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-display text-xl font-semibold text-[#174D32]">
                    ₹{companionPricing.sellingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
