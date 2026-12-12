"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Api } from "@/lib/api";
import { getProductPricing, isProductAvailable, type ProductDetail } from "@/lib/products";
import CenteredToast from "@/components/ui/CenteredToast";

interface CouponOffer {
  _id: string;
  code: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  minOrderAmount?: number;
}

interface OffersResponse {
  data?: {
    data?: CouponOffer[];
  };
}

interface ProductPurchaseBoxProps {
  product: ProductDetail;
  darkTheme?: boolean;
}

export function ProductPurchaseBox({ product, darkTheme = false }: ProductPurchaseBoxProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const boxRef = useRef<HTMLDivElement | null>(null);
  const available = isProductAvailable(product);
  const { sellingPrice } = getProductPricing(product);
  const maxQty = product.continueSellingWhenOutOfStock
    ? 10
    : typeof product.stock === "number" && product.stock > 0
      ? Math.min(product.stock, 10)
      : 10;

  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [activeOffer, setActiveOffer] = useState<CouponOffer | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    let active = true;
    Api<OffersResponse>("get", "/coupons/public", undefined, { token: null })
      .then((res) => {
        const first = res?.data?.data?.[0] || null;
        if (active) setActiveOffer(first);
      })
      .catch(() => {
        // Ignore coupon fetch errors quietly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const labelColor = darkTheme ? "text-[#E9F1E5]" : "text-[#4A5D52]";
  const borderColor = darkTheme ? "border-white/25" : "border-[#DCE5D8]";
  const qtyBg = darkTheme ? "bg-white/10 text-white" : "bg-white text-[#174D32]";
  const dividerColor = darkTheme ? "border-white/15" : "border-[#DCE5D8]";
  const trustTitleColor = darkTheme ? "text-white" : "text-[#174D32]";
  const trustSubColor = darkTheme ? "text-[#E9F1E5]/75" : "text-[#4A5D52]";

  // Estimate daily value over a standard 30-day wellness ritual
  const perDayValue = Math.max(1, Math.round(sellingPrice / 30));

  async function handleAddToCart() {
    if (!available || busy) return;
    setBusy(true);
    setToast(null);
    const res = await addToCart(product, quantity);
    setBusy(false);
    setToast({ type: res.ok ? "success" : "error", message: res.message });
  }

  async function handleBuyNow() {
    if (!available || busy) return;
    setBusy(true);
    setToast(null);
    const res = await addToCart(product, quantity);
    setBusy(false);
    if (res.ok) {
      router.push("/checkout");
    } else {
      setToast({ type: "error", message: res.message });
    }
  }

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <div ref={boxRef} className="space-y-5">
        {/* Daily Value & Active Offer Visibility */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className={labelColor}>
            Approx. <strong className={trustTitleColor}>₹{perDayValue}/day</strong> for a 30-day
            daily ritual
          </span>
          {activeOffer && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold uppercase tracking-[0.12em] ${
                darkTheme
                  ? "bg-white/15 text-[#F8F5E9]"
                  : "bg-[#E9F1E5] text-[#174D32]"
              }`}
            >
              Code {activeOffer.code}:{" "}
              {activeOffer.discountType === "percentage"
                ? `${activeOffer.discountValue}% Off`
                : `₹${activeOffer.discountValue} Off`}
            </span>
          )}
        </div>

        {/* Stock & Quantity Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                available ? "bg-[#397A50]" : "bg-red-500"
              }`}
            />
            <span
              className={
                available
                  ? darkTheme
                    ? "text-[#E9F1E5]"
                    : "text-[#174D32]"
                  : "text-red-500"
              }
            >
              {available
                ? typeof product.stock === "number" && product.stock > 0
                  ? product.stock <= 10
                    ? `Small Batch · Only ${product.stock} Left`
                    : `In Stock (${product.stock} ready to ship)`
                  : "In Stock · Ready to Dispatch"
                : "Currently Out of Stock"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>
              Qty
            </span>
            <div className={`inline-flex items-center rounded-full border ${borderColor} ${qtyBg}`}>
              <button
                type="button"
                disabled={!available || quantity <= 1 || busy}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="min-h-11 min-w-11 flex items-center justify-center text-base font-semibold disabled:opacity-40 cursor-pointer"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                disabled={!available || quantity >= maxQty || busy}
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                aria-label="Increase quantity"
                className="min-h-11 min-w-11 flex items-center justify-center text-base font-semibold disabled:opacity-40 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Primary & Secondary Conversion Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={!available || busy}
            onClick={handleBuyNow}
            className={`sm:flex-[1.35] rounded-full px-7 py-3.5 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer min-h-12 ${
              darkTheme
                ? "bg-[#F8F5E9] text-[#174D32] hover:bg-white"
                : "bg-[#174D32] text-white hover:bg-[#113B26]"
            }`}
          >
            {busy ? "Processing..." : `Buy Now — ₹${(sellingPrice * quantity).toLocaleString("en-IN")}`}
          </button>
          <button
            type="button"
            disabled={!available || busy}
            onClick={handleAddToCart}
            className={`sm:flex-1 rounded-full px-6 py-3.5 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer min-h-12 ${
              darkTheme
                ? "border border-white/45 bg-transparent text-white hover:bg-white/10"
                : "border border-[#174D32] bg-transparent text-[#174D32] hover:bg-[#E9F1E5]"
            }`}
          >
            {busy ? "Updating..." : "Add to Cart"}
          </button>
        </div>

        {/* Pre-Purchase Trust, Dispatch & Security Ledger (Borderless) */}
        <dl className={`border-t ${dividerColor} divide-y ${dividerColor} text-xs`}>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className={`font-semibold ${trustTitleColor}`}>Dispatch &amp; Delivery</dt>
            <dd className={`text-right ${trustSubColor}`}>
              Dispatched in 1–2 days &middot; 3–7 day India delivery
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className={`font-semibold ${trustTitleColor}`}>Secure Checkout</dt>
            <dd className={`text-right ${trustSubColor}`}>
              Razorpay &middot; UPI, Cards &amp; Net Banking
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className={`font-semibold ${trustTitleColor}`}>Craft &amp; Support</dt>
            <dd className={`text-right ${trustSubColor}`}>
              Small-batch herbal purity &middot; Transparent return policy
            </dd>
          </div>
        </dl>
      </div>

      {/* Scroll-Triggered Sticky Purchase Bar (Mobile Bottom + Desktop Floating Bar) */}
      {showStickyBar && (
        <div
          role="region"
          aria-label="Quick purchase bar"
          className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DCE5D8] bg-white/95 backdrop-blur-md shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-semibold text-[#174D32] truncate">
                {product.name}
              </p>
              <div className="flex items-baseline gap-2 text-xs">
                <span className="font-semibold text-[#15241C]">
                  ₹{sellingPrice.toLocaleString("en-IN")}
                </span>
                <span className="hidden sm:inline text-[#4A5D52]">
                  &middot; {available ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={!available || busy}
                onClick={handleAddToCart}
                className="rounded-full border border-[#174D32] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#174D32] hover:bg-[#E9F1E5] transition disabled:opacity-50 cursor-pointer min-h-11"
              >
                Add to Cart
              </button>
              <button
                type="button"
                disabled={!available || busy}
                onClick={handleBuyNow}
                className="rounded-full bg-[#174D32] px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#113B26] transition disabled:opacity-50 cursor-pointer min-h-11"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
