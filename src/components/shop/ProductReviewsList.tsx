"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Api } from "@/lib/api";
import type { ProductReview } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { StarIcon } from "@/components/ui/Icons";

interface ExtendedReview extends ProductReview {
  reviewerName?: string;
  reviewerRole?: string;
  reviewerPhoto?: string;
  user?: {
    fullname?: string;
    image?: string;
  };
}

interface ReviewsResponse {
  data?: {
    data?: ExtendedReview[];
  };
}

export function ProductReviewsList({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<ExtendedReview[]>([]);
  const [ratingFilter, setRatingFilter] = useState<number | "all">("all");
  const [sortBy, setSortBy] = useState<"highest" | "newest">("highest");
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    Api<ReviewsResponse>("get", `/reviews/product/${productId}?limit=12`, undefined, {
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

  const { average, distribution, filtered } = useMemo(() => {
    if (!reviews.length) {
      return {
        average: 0,
        distribution: [5, 4, 3, 2, 1].map((s) => ({ stars: s, count: 0, pct: 0 })),
        filtered: [] as ExtendedReview[],
      };
    }

    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    for (const r of reviews) {
      const s = Math.min(5, Math.max(1, Math.round(r.rating || 5)));
      counts[s] = (counts[s] || 0) + 1;
      sum += s;
    }

    const dist = [5, 4, 3, 2, 1].map((s) => ({
      stars: s,
      count: counts[s] || 0,
      pct: Math.round(((counts[s] || 0) / reviews.length) * 100),
    }));

    const list = reviews.filter((r) => {
      const s = Math.min(5, Math.max(1, Math.round(r.rating || 5)));
      if (ratingFilter === "all") return true;
      if (ratingFilter === 3) return s <= 3;
      return s === ratingFilter;
    });

    const sorted = [...list].sort((a, b) => {
      if (sortBy === "highest") {
        return (b.rating || 5) - (a.rating || 5);
      }
      const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return tb - ta;
    });

    return {
      average: sum / reviews.length,
      distribution: dist,
      filtered: sorted,
    };
  }, [reviews, ratingFilter, sortBy]);

  if (!reviews.length) return null;

  const featured = filtered[0] || reviews[0];
  const remaining = filtered.slice(1);

  const getAuthor = (r: ExtendedReview) =>
    r.reviewerName?.trim() || r.user?.fullname?.trim() || "Verified Customer";
  const getPhoto = (r: ExtendedReview) => r.reviewerPhoto || r.user?.image || "";

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white border-t border-[#DCE5D8]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Rating Summary & Histogram */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                Verified Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
                Customer Experience
              </h2>
            </div>

            <div className="border-t border-b border-[#DCE5D8] py-6 space-y-5">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl font-semibold text-[#174D32]">
                  {average.toFixed(1)}
                </span>
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(average) ? "text-[#174D32]" : "text-[#DCE5D8]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-[#4A5D52]">
                    Based on {reviews.length} verified {reviews.length === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>

              {/* 5-Star Distribution Bars */}
              <div className="space-y-2">
                {distribution.map((row) => (
                  <button
                    key={row.stars}
                    type="button"
                    onClick={() =>
                      setRatingFilter((prev) => (prev === row.stars ? "all" : row.stars))
                    }
                    className="w-full flex items-center gap-3 text-xs cursor-pointer group"
                  >
                    <span className="w-8 text-left font-semibold text-[#174D32]">
                      {row.stars}★
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-[#E9F1E5] overflow-hidden">
                      <div
                        className="h-full bg-[#174D32] transition-all"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[#4A5D52] group-hover:text-[#174D32]">
                      {row.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Filter & Sort Controls */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { label: "All", value: "all" },
                    { label: "5★", value: 5 },
                    { label: "4★", value: 4 },
                    { label: "3★ & below", value: 3 },
                  ] as const
                ).map((chip) => (
                  <button
                    key={String(chip.value)}
                    type="button"
                    onClick={() => setRatingFilter(chip.value)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer min-h-9 ${
                      ratingFilter === chip.value
                        ? "border-[#174D32] bg-[#174D32] text-white"
                        : "border-[#DCE5D8] bg-[#F8F5E9] text-[#174D32] hover:bg-[#E9F1E5]"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4A5D52]">
                <span>Sort:</span>
                <button
                  type="button"
                  onClick={() => setSortBy("highest")}
                  className={`underline underline-offset-4 cursor-pointer ${
                    sortBy === "highest" ? "font-semibold text-[#174D32]" : ""
                  }`}
                >
                  Highest Rated
                </button>
                <span>&middot;</span>
                <button
                  type="button"
                  onClick={() => setSortBy("newest")}
                  className={`underline underline-offset-4 cursor-pointer ${
                    sortBy === "newest" ? "font-semibold text-[#174D32]" : ""
                  }`}
                >
                  Newest
                </button>
              </div>
            </div>
          </div>

          {/* Right Featured Story + Hairline Review Ledger */}
          <div className="lg:col-span-8 space-y-10">
            {featured ? (
              <>
                {/* Featured Review Spotlight */}
                <article className="rounded-[2rem] bg-[#F8F5E9] border border-[#DCE5D8] p-7 sm:p-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                      Featured Verified Story
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.round(featured.rating || 5)
                              ? "text-[#174D32]"
                              : "text-[#DCE5D8]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {featured.title && (
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#174D32]">
                      {featured.title}
                    </h3>
                  )}

                  {featured.comment && (
                    <blockquote className="font-display text-xl sm:text-2xl text-[#15241C] leading-relaxed">
                      &ldquo;{featured.comment}&rdquo;
                    </blockquote>
                  )}

                  <div className="pt-3 border-t border-[#DCE5D8] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {getPhoto(featured) ? (
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#DCE5D8] bg-white">
                          <Image
                            src={getPhoto(featured)}
                            alt={getAuthor(featured)}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174D32] font-display text-sm font-semibold text-white">
                          {getAuthor(featured).charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[#174D32]">
                          {getAuthor(featured)}
                        </p>
                        <p className="text-xs text-[#4A5D52]">
                          {featured.reviewerRole || "Verified Buyer"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setHelpfulVotes((prev) => ({
                          ...prev,
                          [featured._id]: !prev[featured._id],
                        }))
                      }
                      className="rounded-full border border-[#DCE5D8] bg-white px-4 py-1.5 text-xs font-medium text-[#174D32] hover:bg-[#E9F1E5] transition cursor-pointer min-h-9"
                    >
                      {helpfulVotes[featured._id] ? "Marked Helpful (1)" : "Helpful"}
                    </button>
                  </div>
                </article>

                {/* Hairline Review Ledger */}
                {remaining.length > 0 && (
                  <div className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                    {remaining.map((review) => {
                      const stars = Math.min(5, Math.max(1, Math.round(review.rating || 5)));
                      const author = getAuthor(review);
                      const photo = getPhoto(review);

                      return (
                        <article key={review._id} className="py-6 space-y-3">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              {photo && (
                                <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#DCE5D8]">
                                  <Image
                                    src={photo}
                                    alt={author}
                                    fill
                                    sizes="36px"
                                    className="object-cover"
                                  />
                                </div>
                              )}
                              <div>
                                <p className="text-sm font-semibold text-[#174D32]">{author}</p>
                                <p className="text-xs text-[#4A5D52]">
                                  {review.reviewerRole || "Verified Buyer"}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <StarIcon
                                  key={i}
                                  className={`h-3.5 w-3.5 ${
                                    i < stars ? "text-[#174D32]" : "text-[#DCE5D8]"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {review.title && (
                            <h3 className="font-display text-lg font-semibold text-[#174D32]">
                              {review.title}
                            </h3>
                          )}

                          {review.comment && (
                            <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                              &ldquo;{review.comment}&rdquo;
                            </p>
                          )}

                          <div className="pt-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setHelpfulVotes((prev) => ({
                                  ...prev,
                                  [review._id]: !prev[review._id],
                                }))
                              }
                              className="text-xs font-medium text-[#4A5D52] hover:text-[#174D32] underline underline-offset-4 cursor-pointer"
                            >
                              {helpfulVotes[review._id] ? "Helpful (1)" : "Mark as helpful"}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-[#4A5D52] py-8 border-t border-[#DCE5D8]">
                No reviews match the selected star filter.{" "}
                <button
                  type="button"
                  onClick={() => setRatingFilter("all")}
                  className="font-semibold text-[#174D32] underline cursor-pointer"
                >
                  Show all reviews
                </button>
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
