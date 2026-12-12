"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { StarIcon } from "@/components/ui/Icons";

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
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  useEffect(() => {
    let active = true;

    Api<ReviewsResponse>("get", "/reviews/public?limit=12", undefined, { token: null })
      .then((res) => {
        const list = res?.data?.data || [];
        if (active) setReviews(list);
      })
      .catch(() => {
        // Hide quietly if reviews cannot be fetched
      });

    return () => {
      active = false;
    };
  }, []);

  if (!reviews.length) return null;

  const pageSize = 8;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const visible = reviews.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize);
  const featured = visible[activeReviewIdx] || visible[0];

  const getAuthor = (r: ReviewItem) =>
    r.reviewerName?.trim() || r.user?.fullname?.trim() || "Verified Customer";
  const getRole = (r: ReviewItem) =>
    r.reviewerRole?.trim() || r.product?.name || "Verified Buyer";
  const getPhoto = (r: ReviewItem) => r.reviewerPhoto || r.user?.image || "";
  const getStars = (r: ReviewItem) => Math.min(5, Math.max(1, Math.round(r.rating || 5)));

  const featuredStars = getStars(featured);
  const featuredAuthor = getAuthor(featured);
  const featuredRole = getRole(featured);
  const featuredPhoto = getPhoto(featured);

  return (
    <section className="relative bg-[#E9F1E5]/45 py-20 sm:py-28 border-y border-[#DCE5D8]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Featured Story Spotlight (7 columns) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                06 / Customer Stories
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
                Real Stories, Real Relief
              </h2>
            </div>

            <div className="border-t border-[#DCE5D8] pt-8 space-y-6">
              <div
                className="flex items-center gap-1"
                aria-label={`${featuredStars} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${
                      i < featuredStars ? "text-[#174D32]" : "text-[#DCE5D8]"
                    }`}
                  />
                ))}
              </div>

              {featured.comment && (
                <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-normal text-[#174D32] leading-[1.3]">
                  &ldquo;{featured.comment}&rdquo;
                </blockquote>
              )}

              <div className="flex items-center justify-between gap-4 pt-4">
                <div className="flex items-center gap-3.5">
                  {featuredPhoto ? (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DCE5D8] bg-white">
                      <Image
                        src={featuredPhoto}
                        alt={featuredAuthor}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#174D32] font-display text-lg font-semibold text-white">
                      {featuredAuthor.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-display text-lg font-semibold text-[#174D32]">
                      {featuredAuthor}
                    </p>
                    <p className="text-xs text-[#4A5D52]">{featuredRole}</p>
                  </div>
                </div>

                {/* Next / Prev story controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReviewIdx(
                        (prev) => (prev - 1 + visible.length) % visible.length,
                      )
                    }
                    aria-label="Previous customer story"
                    className="h-11 w-11 rounded-full border border-[#DCE5D8] bg-white text-[#174D32] hover:bg-[#174D32] hover:text-white transition cursor-pointer flex items-center justify-center text-sm"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReviewIdx((prev) => (prev + 1) % visible.length)
                    }
                    aria-label="Next customer story"
                    className="h-11 w-11 rounded-full border border-[#DCE5D8] bg-white text-[#174D32] hover:bg-[#174D32] hover:text-white transition cursor-pointer flex items-center justify-center text-sm"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Compact Reader Selector List (5 columns) */}
          <div className="lg:col-span-5">
            <div className="border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
              {visible.map((review, idx) => {
                const isSelected = idx === activeReviewIdx;
                const author = getAuthor(review);
                const role = getRole(review);
                const stars = getStars(review);

                return (
                  <button
                    key={review._id}
                    type="button"
                    onClick={() => setActiveReviewIdx(idx)}
                    className={`w-full text-left py-3.5 px-4 transition-colors flex items-center justify-between gap-4 cursor-pointer min-h-11 ${
                      isSelected ? "bg-white" : "hover:bg-white/60"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-[#174D32] truncate">
                        {author}
                      </p>
                      <p className="text-xs text-[#4A5D52] truncate">{role}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-medium text-[#174D32]">
                        {stars}.0
                      </span>
                      <StarIcon className="h-3.5 w-3.5 text-[#174D32]" />
                    </div>
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-5 flex items-center justify-between text-xs text-[#4A5D52]">
                <button
                  type="button"
                  onClick={() => {
                    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
                    setActiveReviewIdx(0);
                  }}
                  className="font-semibold text-[#174D32] underline underline-offset-4 cursor-pointer min-h-11 px-1"
                >
                  Previous Batch
                </button>
                <span>
                  Page {pageIndex + 1} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPageIndex((prev) => (prev + 1) % totalPages);
                    setActiveReviewIdx(0);
                  }}
                  className="font-semibold text-[#174D32] underline underline-offset-4 cursor-pointer min-h-11 px-1"
                >
                  Next Batch
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
