"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Api } from "@/lib/api";
import { getProductPricing, type ProductDetail } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { LeafIcon } from "@/components/ui/Icons";
import CenteredToast from "@/components/ui/CenteredToast";

interface ProductsResponse {
  data?: {
    data?: ProductDetail[];
  };
}

export function ShopView() {
  const [products, setProducts] = useState<ProductDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await Api<ProductsResponse>("get", "/products/public", undefined, {
          token: null,
        });
        const list = res?.data?.data || [];
        if (active) {
          setProducts(list);
        }
      } catch (err) {
        console.error("Failed to load shop products:", err);
        if (active) {
          setError("Unable to load products right now. Please try again.");
          setToast({ type: "error", message: "Unable to load products. Please try again." });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      {/* A. Shop Hero Section */}
      <section className="relative overflow-hidden bg-[#F8F5E9] py-14 sm:py-20 border-b border-[#DCE5D8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E9F1E5]/90 blur-2xl"
        />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-[#4A5D52]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#174D32] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#174D32] font-semibold">Shop</li>
            </ol>
          </nav>

          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-[#E9F1E5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D32]">
              <LeafIcon className="h-3.5 w-3.5 text-[#397A50]" />
              <span>Ayurvedic Formulations</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#174D32]">
              Explore Our Products
            </h1>
            <p className="text-base sm:text-lg text-[#4A5D52] leading-relaxed">
              Discover Ayurvedic-inspired wellness products from KTG Veda.
            </p>
          </div>
        </Container>
      </section>

      {/* B. Products Section */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          {loading ? (
            <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="h-[440px] rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/60 animate-pulse"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="text-sm font-medium text-red-700">{error}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/60 p-10 text-center space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                No Products Available
              </h2>
              <p className="text-sm text-[#4A5D52]">
                Our wellness formulations are currently being updated. Please check back soon or contact our team for assistance.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
              {products.map((product) => {
                const { sellingPrice, originalPrice } = getProductPricing(product);
                return (
                  <ProductCard
                    key={product._id}
                    id={product._id}
                    name={product.name}
                    description={product.description || ""}
                    image={product.images?.[0] || "/images/hero-ayurveda.jpg"}
                    price={sellingPrice}
                    originalPrice={originalPrice}
                    rating={product.avgRating ?? product.rating}
                    reviewCount={product.reviewCount}
                    href={`/shop/${product.slug}`}
                    shopHref={`/shop/${product.slug}`}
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
