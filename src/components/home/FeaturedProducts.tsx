"use client";

import { useEffect, useState } from "react";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import CenteredToast from "@/components/ui/CenteredToast";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  images?: string[];
  price: number;
  finalPrice?: number;
  compareAtPrice?: number;
  avgRating?: number;
  rating?: number;
  reviewCount?: number;
}

interface ProductsResponse {
  data?: {
    data?: Product[];
  };
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const featuredRes = await Api<ProductsResponse>("get", "/products/featured", undefined, {
          token: null,
        });
        let list = featuredRes?.data?.data || [];

        if (!list.length) {
          const publicRes = await Api<ProductsResponse>(
            "get",
            "/products/public?limit=2",
            undefined,
            { token: null },
          );
          list = publicRes?.data?.data || [];
        }

        if (active) {
          setProducts(list.slice(0, 2));
        }
      } catch (err) {
        console.error("Failed to fetch featured products:", err);
        if (active) {
          setError("Unable to load featured products right now.");
          setToast({
            type: "error",
            message: "Failed to load featured products. Please try again.",
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchFeaturedProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <section id="featured-products" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Wellness Products"
            title="Featured Formulations"
            description="Thoughtfully crafted Ayurvedic blends designed to support your daily blood-sugar wellness ritual."
            align="center"
          />

          {loading ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="h-[420px] rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/60 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <p className="mt-10 text-center text-sm text-red-600">{error}</p>
          ) : products.length === 0 ? (
            <p className="mt-10 text-center text-sm text-[#4A5D52]">
              No products are currently published. Check back soon.
            </p>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
              {products.map((p) => {
                const sellingPrice =
                  typeof p.finalPrice === "number" && p.finalPrice > 0
                    ? p.finalPrice
                    : p.price;
                const originalPrice =
                  typeof p.compareAtPrice === "number" && p.compareAtPrice > sellingPrice
                    ? p.compareAtPrice
                    : typeof p.finalPrice === "number" && p.finalPrice < p.price
                      ? p.price
                      : undefined;

                return (
                  <ProductCard
                    key={p._id}
                    id={p._id}
                    name={p.name}
                    description={p.description || ""}
                    image={p.images?.[0] || "/images/hero-ayurveda.jpg"}
                    price={sellingPrice}
                    originalPrice={originalPrice}
                    rating={p.avgRating ?? p.rating}
                    reviewCount={p.reviewCount}
                    href={`/shop/${p.slug}`}
                    shopHref={`/shop/${p.slug}`}
                  />
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
