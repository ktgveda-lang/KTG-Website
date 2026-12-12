import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { ArrowRightIcon, StarIcon } from "./Icons";

export interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  href?: string;
  shopHref?: string;
  currency?: string;
}

export function ProductCard({
  id,
  name,
  description,
  image,
  price,
  originalPrice,
  rating,
  reviewCount,
  href,
  shopHref,
  currency = "₹",
}: ProductCardProps) {
  const hasRating = typeof rating === "number" && rating > 0;
  const hasDiscount = typeof originalPrice === "number" && originalPrice > price;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;
  const productUrl = href ?? `/shop/${id}`;
  const buyUrl = shopHref ?? productUrl;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5D8] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={productUrl}
        className="relative block aspect-square w-full overflow-hidden bg-[#F8F5E9]"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {hasDiscount && discountPercent > 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-[#174D32] px-3 py-1 text-xs font-semibold text-white shadow-xs">
            {discountPercent}% OFF
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {hasRating && (
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#174D32]">
            <StarIcon className="h-3.5 w-3.5 text-[#C59B27]" />
            <span>{rating.toFixed(1)}</span>
            {typeof reviewCount === "number" && reviewCount > 0 && (
              <span className="text-[#4A5D52]">({reviewCount})</span>
            )}
          </div>
        )}

        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#174D32] line-clamp-1">
          <Link href={productUrl} className="hover:text-[#397A50] transition-colors">
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-[#4A5D52] leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="mt-auto pt-5 space-y-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl font-semibold text-[#15241C]">
              {currency}
              {price.toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span className="text-sm text-[#4A5D52] line-through">
                {currency}
                {originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex flex-col min-[375px]:flex-row flex-wrap items-stretch min-[375px]:items-center gap-3">
            <Button href={productUrl} variant="outline" size="sm" className="flex-1">
              View Details
            </Button>
            <Button href={buyUrl} variant="primary" size="sm" className="flex-1">
              Shop Now
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
