"use client";
import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { Api, ApiError } from "@/lib/api";
import type { ProductDetail } from "@/lib/products";
import { getProductPricing, isProductAvailable } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { ProductDetailOne } from "./ProductDetailOne";
import { ProductDetailTwo } from "./ProductDetailTwo";
interface SingleProductResponse {
    data?: {
        data?: ProductDetail;
    };
}
interface ListProductsResponse {
    data?: {
        data?: ProductDetail[];
    };
}
export function ProductDetailClient({ slug }: {
    slug: string;
}) {
    const [product, setProduct] = useState<ProductDetail | null>(null);
    const [relatedProduct, setRelatedProduct] = useState<ProductDetail | null>(null);
    const [layoutVariant, setLayoutVariant] = useState<1 | 2>(1);
    const [loading, setLoading] = useState(true);
    const [isNotFound, setIsNotFound] = useState(false);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let active = true;
        const loadProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                setIsNotFound(false);
                const [productRes, listRes] = await Promise.all([
                    Api<SingleProductResponse>("get", `/products/slug/${encodeURIComponent(slug)}`, undefined, { token: null }),
                    Api<ListProductsResponse>("get", "/products/public?limit=5", undefined, {
                        token: null,
                    }).catch(() => null),
                ]);
                const current = productRes?.data?.data;
                if (!current) {
                    if (active)
                        setIsNotFound(true);
                    return;
                }
                const allProducts = listRes?.data?.data || [];
                const currentIndex = allProducts.findIndex((p) => p._id === current._id || p.slug === current.slug);
                const other = allProducts.find((p) => p._id !== current._id) || null;
                if (active) {
                    setProduct(current);
                    setRelatedProduct(other);
                    setLayoutVariant(currentIndex === 1 ? 2 : 1);
                }
            }
            catch (err) {
                if (err instanceof ApiError && err.status === 404) {
                    if (active)
                        setIsNotFound(true);
                    return;
                }
                console.error("Failed to load product detail:", err);
                if (active) {
                    setError("Unable to load product details right now. Please try again.");
                }
            }
            finally {
                if (active)
                    setLoading(false);
            }
        };
        loadProduct();
        return () => {
            active = false;
        };
    }, [slug]);
    if (isNotFound) {
        notFound();
    }
    if (loading) {
        return (<section className="py-16 bg-[#F8F5E9]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="aspect-[4/3] rounded-3xl bg-[#E9F1E5] animate-pulse"/>
            <div className="space-y-4">
              <div className="h-6 w-36 rounded-full bg-[#E9F1E5] animate-pulse"/>
              <div className="h-10 w-3/4 rounded-xl bg-[#E9F1E5] animate-pulse"/>
              <div className="h-24 w-full rounded-xl bg-[#E9F1E5] animate-pulse"/>
              <div className="h-12 w-48 rounded-full bg-[#E9F1E5] animate-pulse"/>
            </div>
          </div>
        </Container>
      </section>);
    }
    if (error || !product) {
        return (<section className="py-20 bg-[#F8F5E9]">
        <Container className="text-center">
          <p className="text-sm font-medium text-red-600">
            {error || "Product not found."}
          </p>
        </Container>
      </section>);
    }
    const { sellingPrice } = getProductPricing(product);
    const available = isProductAvailable(product);
    const rating = product.avgRating ?? product.rating;
    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description || "",
        image: product.images?.length ? product.images : ["/images/og-image.jpg"],
        sku: product.sku || product._id,
        brand: {
            "@type": "Brand",
            name: product.brand || "KTG Veda",
        },
        offers: {
            "@type": "Offer",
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
    };
    return (<>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}/>
      {layoutVariant === 2 ? (<ProductDetailTwo product={product} relatedProduct={relatedProduct}/>) : (<ProductDetailOne product={product} relatedProduct={relatedProduct}/>)}
    </>);
}
