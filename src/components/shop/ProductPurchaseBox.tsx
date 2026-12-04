"use client";

import { useState } from "react";
import Link from "next/link";
import { isProductAvailable, type ProductDetail } from "@/lib/products";

interface ProductPurchaseBoxProps {
  product: ProductDetail;
  darkTheme?: boolean;
}

export function ProductPurchaseBox({ product, darkTheme = false }: ProductPurchaseBoxProps) {
  const available = isProductAvailable(product);
  const maxQty =
    typeof product.stock === "number" && product.stock > 0
      ? Math.min(product.stock, 10)
      : 10;
  const [quantity, setQuantity] = useState(1);

  const labelColor = darkTheme ? "text-[#E9F1E5]" : "text-[#4A5D52]";
  const borderColor = darkTheme ? "border-white/25" : "border-[#DCE5D8]";
  const qtyBg = darkTheme ? "bg-white/10 text-white" : "bg-white text-[#174D32]";

  return (
    <div className="space-y-4">
      {/* Stock badge */}
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            available ? "bg-[#397A50]" : "bg-red-500"
          }`}
        />
        <span className={available ? (darkTheme ? "text-[#E9F1E5]" : "text-[#174D32]") : "text-red-500"}>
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
            disabled={!available || quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="px-3.5 py-2 text-sm font-semibold disabled:opacity-40 cursor-pointer"
          >
            −
          </button>
          <span className="min-w-8 text-center text-sm font-semibold">{quantity}</span>
          <button
            type="button"
            disabled={!available || quantity >= maxQty}
            onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
            aria-label="Increase quantity"
            className="px-3.5 py-2 text-sm font-semibold disabled:opacity-40 cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Purchase actions (disabled honestly because cart/checkout UI is not active yet) */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Online cart coming soon"
          className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold transition cursor-not-allowed opacity-60 ${
            darkTheme
              ? "border border-white/40 bg-transparent text-white"
              : "border border-[#174D32] bg-transparent text-[#174D32]"
          }`}
        >
          Add to Cart (Unavailable)
        </button>
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Online checkout coming soon"
          className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold transition cursor-not-allowed opacity-60 ${
            darkTheme ? "bg-[#F8F5E9] text-[#174D32]" : "bg-[#174D32] text-white"
          }`}
        >
          Buy Now (Unavailable)
        </button>
      </div>

      <p className={`text-xs leading-relaxed ${labelColor}`}>
        {available
          ? "Online cart & checkout are not yet active on the storefront. "
          : "This formulation is currently out of stock. "}
        <Link
          href="/contact"
          className={`underline underline-offset-4 font-semibold ${
            darkTheme ? "text-white hover:text-[#E9F1E5]" : "text-[#174D32] hover:text-[#397A50]"
          }`}
        >
          Contact our team
        </Link>{" "}
        for order assistance.
      </p>
    </div>
  );
}
