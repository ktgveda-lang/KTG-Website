"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { StarIcon } from "@/components/ui/Icons";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/Motion";
import { AyurvedicDivider, CornerBotanical } from "@/components/ui/BotanicalDecor";

interface ReviewItem {
  _id: string;
  rating: number;
  title?: string;
  comment?: string;
  reviewerName?: string;
  reviewerRole?: string;
  reviewerPhoto?: string;
  user?: {
    fullname?: string;
    image?: string;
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

    Api<ReviewsResponse>("get", "/reviews/public?limit=12", undefined, { token: null })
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

  const pageSize = 4;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const visible = reviews.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize);

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-white">
      <CornerBotanical className="absolute -left-8 top-8 h-40 w-40 text-[#B89242]/15" />
      <CornerBotanical className="absolute -right-8 bottom-8 h-40 w-40 rotate-180 text-[#397A50]/15" />
      <Container className="relative">
        <FadeIn className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50]">
            Customer Stories
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
            Real Stories, <span className="text-[#397A50]">Real Relief</span>
          </h2>
          <AyurvedicDivider className="mt-4" />
        </FadeIn>

        <StaggerGrid key={pageIndex} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((review) => {
            const stars = Math.min(5, Math.max(1, Math.round(review.rating || 5)));
            const author =
              review.reviewerName?.trim() ||
              review.user?.fullname?.trim() ||
              "Verified Customer";
            const role = review.reviewerRole?.trim() || review.product?.name || "Verified Buyer";
            const photo = review.reviewerPhoto || review.user?.image || "";

            return (
              <StaggerItem key={review._id}>
                <article className="h-full flex flex-col justify-between rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <div className="flex items-center gap-3.5">
                      {photo ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#DCE5D8] bg-[#E9F1E5]">
                          <Image
                            src={photo}
                            alt={author}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E5] font-display text-lg font-semibold text-[#174D32]">
                          {author.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold text-[#174D32] truncate">
                          {author}
                        </h3>
                        <p className="text-xs text-[#4A5D52] truncate">{role}</p>
                      </div>
                    </div>

                    {review.comment && (
                      <p className="mt-4 text-sm text-[#4A5D52] leading-relaxed">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    )}
                  </div>

                  <div
                    className="mt-5 flex items-center gap-1"
                    aria-label={`${stars} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-4 w-4 ${i < stars ? "text-[#174D32]" : "text-[#DCE5D8]"}`}
                      />
                    ))}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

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
