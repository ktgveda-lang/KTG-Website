"use client";

import { useEffect, useState } from "react";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/Icons";

interface ReviewItem {
  _id: string;
  rating: number;
  title?: string;
  comment?: string;
  createdAt?: string;
  user?: {
    fullname?: string;
  };
  product?: {
    name?: string;
    slug?: string;
  };
}

interface ReviewsResponse {
  data?: {
    data?: ReviewItem[];
  };
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    let active = true;

    Api<ReviewsResponse>("get", "/reviews/public?limit=9", undefined, { token: null })
      .then((res) => {
        const list = res?.data?.data || [];
        if (active) setReviews(list);
      })
      .catch((err) => {
        console.error("Failed to fetch approved reviews:", err);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!reviews.length) return null;

  const pageSize = 3;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const visible = reviews.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Customer Stories"
          title="Trusted by Our Community"
          description="Verified experiences shared by customers who have made KTG Veda part of their daily routine."
          align="center"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((review) => {
            const stars = Math.min(5, Math.max(1, Math.round(review.rating || 5)));
            const author = review.user?.fullname?.trim() || "Verified Customer";

            return (
              <article
                key={review._id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/50 p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C59B27]"
                    aria-label={`${stars} out of 5 stars`}
                  >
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

                <div className="mt-5 pt-4 border-t border-[#DCE5D8] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#174D32]">{author}</span>
                  {review.product?.name && (
                    <span className="text-[#4A5D52] truncate max-w-[160px]">
                      {review.product.name}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPageIndex((prev) => (prev - 1 + totalPages) % totalPages)}
              aria-label="Previous testimonials"
              className="rounded-full border border-[#DCE5D8] bg-white px-4 py-2 text-xs font-medium text-[#174D32] hover:bg-[#E9F1E5] transition cursor-pointer"
            >
              Previous
            </button>
            <span className="text-xs text-[#4A5D52]">
              {pageIndex + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPageIndex((prev) => (prev + 1) % totalPages)}
              aria-label="Next testimonials"
              className="rounded-full border border-[#DCE5D8] bg-white px-4 py-2 text-xs font-medium text-[#174D32] hover:bg-[#E9F1E5] transition cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
