import { Suspense } from "react";
import type { Metadata } from "next";
import { API_URL } from "@/lib/api";
import { getProductPricing, isProductAvailable, type ProductDetail } from "@/lib/products";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL, truncateMeta } from "@/lib/seo";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import Spinner from "@/components/ui/Spinner";

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function fetchProductBySlug(slug: string): Promise<ProductDetail | null> {
  try {
    const res = await fetch(`${API_URL}/products/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: { data?: ProductDetail } };
    return json?.data?.data || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const rawTitle = product.seo?.metaTitle?.trim() || `${product.name} — Ayurvedic Formulation`;
  const rawDesc =
    product.seo?.metaDescription?.trim() ||
    product.description?.trim() ||
    `${product.name} by KTG Veda — small-batch Ayurvedic formulation crafted for everyday blood-sugar wellness.`;

  const autoKeywords = Array.from(
    new Set([
      ...(product.seo?.metaKeywords || []),
      ...(product.tags || []),
      ...(product.ingredientCards || []).map((c) => c.title).filter(Boolean),
      product.name,
      "KTG Veda",
      "KTG Veda Ayurveda",
      "blood sugar wellness",
    ]),
  ).slice(0, 14);

  return buildPageMetadata({
    title: rawTitle,
    description: truncateMeta(rawDesc, 160),
    path: `/shop/${slug}`,
    keywords: autoKeywords,
    image: product.images?.[0] || "/images/og-image.jpg",
    imageAlt: `${product.name} — KTG Veda`,
  });
}

async function ProductDetailLoader({ params }: PageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  const serverSchemas = product
    ? (() => {
        const { sellingPrice } = getProductPricing(product);
        const available = isProductAvailable(product);
        const rating = product.avgRating ?? product.rating;
        return [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: truncateMeta(product.description || product.name, 300),
            image: product.images?.length ? product.images : [`${SITE_URL}/images/og-image.jpg`],
            sku: product.sku || product._id,
            url: `${SITE_URL}/shop/${slug}`,
            brand: {
              "@type": "Brand",
              name: product.brand || "KTG Veda",
            },
            offers: {
              "@type": "Offer",
              url: `${SITE_URL}/shop/${slug}`,
              priceCurrency: "INR",
              price: sellingPrice,
              availability: available
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
            ...(typeof rating === "number" && rating > 0 && product.reviewCount
              ? {
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: rating,
                    reviewCount: product.reviewCount,
                  },
                }
              : {}),
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: product.name, path: `/shop/${slug}` },
          ]),
        ];
      })()
    : [];

  return (
    <>
      {serverSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ProductDetailClient slug={slug} />
    </>
  );
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<Spinner />}>
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}
