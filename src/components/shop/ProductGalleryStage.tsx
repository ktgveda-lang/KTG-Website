"use client";

import { useEffect, useState, type TouchEvent } from "react";
import Image from "next/image";

interface ProductGalleryStageProps {
  images: string[];
  productName: string;
  discountPercent?: number | null;
  video?: string;
  mode?: "editorial-scroll" | "immersive-stage";
  darkTheme?: boolean;
}

export function ProductGalleryStage({
  images,
  productName,
  discountPercent,
  video,
  mode = "editorial-scroll",
  darkTheme = false,
}: ProductGalleryStageProps) {
  const mediaList = images.length > 0 ? images : ["/images/hero-ayurveda.jpg"];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % mediaList.length);
        setZoomed(false);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, mediaList.length]);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX === null || mediaList.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        setSelectedIndex((prev) => (prev + 1) % mediaList.length);
      } else {
        setSelectedIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
      }
    }
    setTouchStartX(null);
  };

  const openLightbox = (idx: number) => {
    setSelectedIndex(idx);
    setZoomed(false);
    setLightboxOpen(true);
  };

  const borderClass = darkTheme ? "border-white/20" : "border-[#DCE5D8]";

  return (
    <>
      {mode === "editorial-scroll" ? (
        <div className="space-y-4">
          {/* Primary Tall Editorial Frame (Mobile swipeable, Desktop click-to-zoom) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`group relative mx-auto aspect-square w-full max-w-2xl overflow-hidden rounded-[2rem] border ${borderClass} bg-[#F8F5E9]`}
          >
            <Image
              src={mediaList[selectedIndex] || mediaList[0]}
              alt={`${productName} — primary view`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {discountPercent ? (
              <span className="absolute top-5 left-5 rounded-full bg-[#174D32] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                Save {discountPercent}%
              </span>
            ) : null}

            <button
              type="button"
              onClick={() => openLightbox(selectedIndex)}
              aria-label="Open full-screen product gallery"
              className="absolute bottom-5 right-5 rounded-full border border-[#DCE5D8] bg-white/95 px-4 py-2 text-xs font-semibold text-[#174D32] shadow-xs hover:bg-[#174D32] hover:text-white transition cursor-pointer min-h-11"
            >
              Inspect &amp; Zoom
            </button>

            {mediaList.length > 1 && (
              <div className="lg:hidden absolute bottom-5 left-5 rounded-full bg-[#174D32]/85 px-3 py-1 text-[11px] font-semibold text-white">
                0{selectedIndex + 1} / 0{mediaList.length}
              </div>
            )}
          </div>

          {/* Mobile Thumbnail Strip */}
          {mediaList.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5 lg:hidden">
              {mediaList.map((img, idx) => (
                <button
                  key={`${img}-m-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                    selectedIndex === idx ? "border-[#174D32]" : "border-[#DCE5D8] opacity-70"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Desktop Stacked Editorial Secondary Frames */}
          {mediaList.length > 1 && (
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {mediaList.slice(1).map((img, idx) => {
                const actualIdx = idx + 1;
                return (
                  <button
                    key={`${img}-d-${actualIdx}`}
                    type="button"
                    onClick={() => openLightbox(actualIdx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE5D8] bg-[#E9F1E5] text-left cursor-pointer"
                  >
                    <Image
                      src={img}
                      alt={`${productName} detail ${actualIdx + 1}`}
                      fill
                      sizes="26vw"
                      className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#174D32] opacity-0 group-hover:opacity-100 transition-opacity">
                      View 0{actualIdx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Optional Product Video Showcase */}
          {video && (
            <div className="overflow-hidden rounded-2xl border border-[#DCE5D8] bg-black">
              <video
                src={video}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video object-cover"
              />
            </div>
          )}
        </div>
      ) : (
        /* Immersive Cinema Stage (for Product 2) */
        <div className="space-y-4">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`group relative mx-auto aspect-square w-full max-w-2xl overflow-hidden rounded-[2rem] border ${borderClass} bg-[#F8F5E9]`}
          >
            <Image
              src={mediaList[selectedIndex] || mediaList[0]}
              alt={`${productName} — showcase view`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              {mediaList.length > 1 ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-[#15241C]/80 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold text-white">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length)
                    }
                    aria-label="Previous image"
                    className="px-1.5 hover:text-[#E9F1E5] cursor-pointer"
                  >
                    &larr;
                  </button>
                  <span>
                    0{selectedIndex + 1} / 0{mediaList.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % mediaList.length)}
                    aria-label="Next image"
                    className="px-1.5 hover:text-[#E9F1E5] cursor-pointer"
                  >
                    &rarr;
                  </button>
                </div>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => openLightbox(selectedIndex)}
                aria-label="Open full-screen gallery"
                className="rounded-full bg-[#F8F5E9] px-4 py-2 text-xs font-semibold text-[#174D32] hover:bg-white transition cursor-pointer min-h-11"
              >
                Full Screen &amp; Zoom
              </button>
            </div>
          </div>

          {mediaList.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {mediaList.map((img, idx) => (
                <button
                  key={`${img}-c-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                    selectedIndex === idx
                      ? darkTheme
                        ? "border-[#F8F5E9]"
                        : "border-[#174D32]"
                      : darkTheme
                        ? "border-white/20 opacity-65 hover:opacity-100"
                        : "border-[#DCE5D8] opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${productName} angle ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}

          {video && (
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-black">
              <video
                src={video}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* Full-Screen Interactive Lightbox with Zoom */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-[#15241C]/95 backdrop-blur-md text-white"
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9F1E5]">
              {productName} &middot; 0{selectedIndex + 1} / 0{mediaList.length}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition cursor-pointer min-h-11"
              >
                {zoomed ? "Reset Zoom" : "Zoom 1.75x"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomed(false);
                }}
                aria-label="Close gallery viewer"
                className="rounded-full bg-white text-[#174D32] px-4 py-2 text-xs font-semibold hover:bg-[#F8F5E9] transition cursor-pointer min-h-11"
              >
                Close &times;
              </button>
            </div>
          </div>

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => setZoomed((z) => !z)}
            className="relative flex-1 overflow-auto flex items-center justify-center p-4 sm:p-10 cursor-zoom-in"
          >
            <div
              className={`relative w-full max-w-4xl aspect-[4/3] transition-transform duration-300 ${
                zoomed ? "scale-150 sm:scale-175 cursor-zoom-out" : "scale-100"
              }`}
            >
              <Image
                src={mediaList[selectedIndex] || mediaList[0]}
                alt={`${productName} enlarged view ${selectedIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>

          {mediaList.length > 1 && (
            <div className="flex items-center justify-center gap-4 px-4 py-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setSelectedIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
                  setZoomed(false);
                }}
                className="rounded-full border border-white/25 px-5 py-2 text-xs font-semibold hover:bg-white/10 transition cursor-pointer min-h-11"
              >
                &larr; Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndex((prev) => (prev + 1) % mediaList.length);
                  setZoomed(false);
                }}
                className="rounded-full border border-white/25 px-5 py-2 text-xs font-semibold hover:bg-white/10 transition cursor-pointer min-h-11"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
