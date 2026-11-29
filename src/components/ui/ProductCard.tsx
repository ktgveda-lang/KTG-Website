import Image from "next/image";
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
  currency = "₹",
}: ProductCardProps) {
  const hasRating = typeof rating === "number" && rating > 0;
  const hasDiscount = typeof originalPrice === "number" && originalPrice > price;
  const productUrl = href ?? `/products/${id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5D8] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F5E9]">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {hasRating && (
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#174D32]">
            <StarIcon className="h-3.5 w-3.5 text-[#C59B27]" />
            <span>{rating.toFixed(1)}</span>
            {typeof reviewCount === "number" && reviewCount > 0 && (
              <span className="text-[#4A5D52]">({reviewCount})</span>
            )}
          </div>
        )}

        <h3 className="font-display text-xl font-semibold text-[#174D32] line-clamp-1">
          {name}
        </h3>
        <p className="mt-1.5 text-sm text-[#4A5D52] leading-relaxed line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-[#15241C]">
              {currency}
              {price.toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span className="text-xs text-[#4A5D52] line-through">
                {currency}
                {originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <Button href={productUrl} variant="outline" size="sm">
            View Product
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
