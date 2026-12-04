"use client";

import { useEffect, useState } from "react";
import { Api } from "@/lib/api";
import type { ProductReview } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/Icons";

interface ReviewsResponse {
  data?: {
    data?: ProductReview[];
  };
}

export function ProductReviewsList({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<ProductReview[]>([]);

  useEffect(() => {
    let active = true;
    Api<ReviewsResponse>("get", `/reviews/product/${productId}?limit=6`, undefined, {
      token: null,
    })
      .then((res) => {
        if (active) setReviews(res?.data?.data || []);
      })
      .catch(() => {
        // Hide quietly if no reviews or request fails
      });
    return () => {
      active = false;
    };
  }, [productId]);

  if (!reviews.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-white border-t border-[#DCE5D8]">
      <Container>
        <SectionHeading
          eyebrow="Verified Reviews"
          title="Customer Feedback"
          align="center"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => {
            const stars = Math.min(5, Math.max(1, Math.round(review.rating || 5)));
            const author = review.user?.fullname?.trim() || "Verified Customer";

            return (
              <article
                key={review._id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/50 p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C59B27]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-4 w-4 ${i < stars ? "text-[#C59B27]" : "text-[#DCE5D8]"}`}
                      />
                    ))}
                  </div>
                  {review.title && (
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#174D32]">
                      {review.title}
                    </h3>
                  )}
                  {review.comment && (
                    <p className="mt-2 text-sm text-[#4A5D52] leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  )}
                </div>
                <p className="mt-4 pt-3 border-t border-[#DCE5D8] text-xs font-semibold text-[#174D32]">
                  {author}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
