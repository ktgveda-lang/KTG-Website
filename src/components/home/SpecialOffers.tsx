"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";

interface OfferCoupon {
  _id: string;
  code: string;
  description?: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  minOrderAmount?: number;
  expiryDate?: string;
}

interface OffersResponse {
  data?: {
    data?: OfferCoupon[];
  };
}

export default function SpecialOffers() {
  const [offers, setOffers] = useState<OfferCoupon[]>([]);

  useEffect(() => {
    let active = true;

    Api<OffersResponse>("get", "/coupons/public", undefined, { token: null })
      .then((res) => {
        const list = res?.data?.data || [];
        if (active) setOffers(list);
      })
      .catch(() => {
        // Hide quietly if offers cannot be fetched
      });

    return () => {
      active = false;
    };
  }, []);

  if (!offers.length) return null;

  return (
    <section className="bg-[#F8F5E9] py-12 sm:py-16 border-b border-[#DCE5D8]">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-[#DCE5D8]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
            07 / Seasonal Privileges
          </p>
          <p className="text-xs text-[#4A5D52]">
            Active store offers configured directly from KTG Veda
          </p>
        </div>

        <div className="divide-y divide-[#DCE5D8]">
          {offers.map((offer) => {
            const valueLabel =
              offer.discountType === "percentage"
                ? `${offer.discountValue}% Off`
                : `₹${offer.discountValue.toLocaleString("en-IN")} Off`;

            return (
              <div
                key={offer._id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center"
              >
                <div className="md:col-span-3">
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                    {valueLabel}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-block border border-[#174D32]/30 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D32]">
                      Code: {offer.code}
                    </span>
                    {typeof offer.minOrderAmount === "number" && offer.minOrderAmount > 0 && (
                      <span className="text-xs text-[#4A5D52]">
                        Min. order ₹{offer.minOrderAmount.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  {offer.description && (
                    <p className="text-sm text-[#4A5D52] leading-relaxed">
                      {offer.description}
                    </p>
                  )}
                </div>

                <div className="md:col-span-3 md:text-right">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-6 hover:decoration-[#174D32] transition-colors min-h-11"
                  >
                    Apply at Shop
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
