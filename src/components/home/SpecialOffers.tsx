"use client";

import { useEffect, useState } from "react";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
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
      .catch((err) => {
        console.error("Failed to fetch active offers:", err);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!offers.length) return null;

  return (
    <section className="py-16 sm:py-20 bg-[#E9F1E5]/60">
      <Container>
        <SectionHeading
          eyebrow="Promotions"
          title="Special Offers"
          description="Current seasonal offers configured in our store."
          align="center"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {offers.map((offer) => {
            const valueLabel =
              offer.discountType === "percentage"
                ? `${offer.discountValue}% Off`
                : `₹${offer.discountValue.toLocaleString("en-IN")} Off`;

            return (
              <div
                key={offer._id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="inline-flex items-center rounded-full bg-[#E9F1E5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#174D32]">
                    {valueLabel}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#174D32]">
                    Code: <span className="tracking-wider">{offer.code}</span>
                  </h3>
                  {offer.description && (
                    <p className="mt-2 text-sm text-[#4A5D52] leading-relaxed">
                      {offer.description}
                    </p>
                  )}
                  {typeof offer.minOrderAmount === "number" && offer.minOrderAmount > 0 && (
                    <p className="mt-2 text-xs text-[#4A5D52]">
                      Applicable on orders of ₹{offer.minOrderAmount.toLocaleString("en-IN")} or more.
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE5D8]">
                  <Button href="/shop" variant="outline" size="sm" className="w-full">
                    Explore Products
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
