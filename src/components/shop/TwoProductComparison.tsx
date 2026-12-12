"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { getProductPricing, type ProductDetail } from "@/lib/products";

interface TwoProductComparisonProps {
  products: ProductDetail[];
  eyebrow?: string;
  title?: string;
  id?: string;
}

export function TwoProductComparison({
  products,
  eyebrow = "Side-by-Side Comparison",
  title = "Understanding Both Formulations",
  id,
}: TwoProductComparisonProps) {
  const [mobileIdx, setMobileIdx] = useState(0);

  if (products.length !== 2) return null;

  const activeProduct = products[mobileIdx] || products[0];
  const activePricing = getProductPricing(activeProduct);

  return (
    <div id={id} className="mt-16 sm:mt-20 border-t border-[#DCE5D8] pt-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h3 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#174D32]">
            {title}
          </h3>
        </div>

        {/* Mobile toggle */}
        <div className="inline-flex sm:hidden rounded-full border border-[#DCE5D8] bg-[#F8F5E9] p-1">
          {products.map((p, i) => (
            <button
              key={p._id}
              type="button"
              onClick={() => setMobileIdx(i)}
              className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                mobileIdx === i ? "bg-[#174D32] text-white" : "text-[#174D32]"
              }`}
            >
              {p.name.split(" ").slice(0, 2).join(" ")}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Hairline Matrix */}
      <div className="hidden sm:grid grid-cols-12 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
        <div className="col-span-4 py-4 pr-6 text-sm font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
          Attribute
        </div>
        {products.map((p) => (
          <div
            key={p._id}
            className="col-span-4 py-4 px-6 border-l border-[#DCE5D8] font-display text-lg font-semibold text-[#174D32]"
          >
            {p.name}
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
              ? (p.ingredientCards || []).slice(0, 4).map((c) => c.title).join(", ")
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
          const { sellingPrice } = getProductPricing(p);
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
                className="text-sm font-semibold text-[#397A50] hover:text-[#174D32] transition-colors"
              >
                View &rarr;
              </Link>
            </div>
          );
        })}
      </div>

      {/* Mobile Compact View */}
      <div className="sm:hidden border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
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
            ₹{activePricing.sellingPrice.toLocaleString("en-IN")}
          </span>
          <Link
            href={`/shop/${activeProduct.slug}`}
            className="text-sm font-semibold text-[#174D32] underline underline-offset-4"
          >
            View Formulation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
