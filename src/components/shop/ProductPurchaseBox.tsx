"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { isProductAvailable, type ProductDetail } from "@/lib/products";
import CenteredToast from "@/components/ui/CenteredToast";

interface ProductPurchaseBoxProps {
  product: ProductDetail;
  darkTheme?: boolean;
}

export function ProductPurchaseBox({ product, darkTheme = false }: ProductPurchaseBoxProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const available = isProductAvailable(product);
  const maxQty = product.continueSellingWhenOutOfStock
    ? 10
    : typeof product.stock === "number" && product.stock > 0
      ? Math.min(product.stock, 10)
      : 10;

  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const labelColor = darkTheme ? "text-[#E9F1E5]" : "text-[#4A5D52]";
  const borderColor = darkTheme ? "border-white/25" : "border-[#DCE5D8]";
  const qtyBg = darkTheme ? "bg-white/10 text-white" : "bg-white text-[#174D32]";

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

      <div className="space-y-4">
        {/* Stock badge */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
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
                ? `In Stock (${product.stock} available)`
                : "In Stock"
              : "Currently Out of Stock"}
          </span>
        </div>

        {/* Quantity selector */}
        <div className="flex items-center gap-4">
          <span className={`text-sm font-medium ${labelColor}`}>Quantity</span>
          <div className={`inline-flex items-center rounded-full border ${borderColor} ${qtyBg}`}>
            <button
              type="button"
              disabled={!available || quantity <= 1 || busy}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="px-3.5 py-2 text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              −
            </button>
            <span className="min-w-8 text-center text-sm font-semibold">{quantity}</span>
            <button
              type="button"
              disabled={!available || quantity >= maxQty || busy}
              onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
              aria-label="Increase quantity"
              className="px-3.5 py-2 text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Purchase actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            disabled={!available || busy}
            onClick={handleAddToCart}
            className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              darkTheme
                ? "border border-white/50 bg-transparent text-white hover:bg-white/10"
                : "border border-[#174D32] bg-transparent text-[#174D32] hover:bg-[#E9F1E5]"
            }`}
          >
            {busy ? "Updating..." : "Add to Cart"}
          </button>
          <button
            type="button"
            disabled={!available || busy}
            onClick={handleBuyNow}
            className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
              darkTheme
                ? "bg-[#F8F5E9] text-[#174D32] hover:bg-white"
                : "bg-[#174D32] text-white hover:bg-[#113B26]"
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </>
  );
}
