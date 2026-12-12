import { Suspense } from "react";
import type { Metadata } from "next";
import { API_URL } from "@/lib/api";
import type { ProductDetail } from "@/lib/products";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import Spinner from "@/components/ui/Spinner";
export const instant = false;
interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    try {
        const res = await fetch(`${API_URL}/products/slug/${encodeURIComponent(slug)}`, {
            next: { revalidate: 60 },
        });
        if (!res.ok) {
            return {
                title: "Product Not Found | KTG Veda",
            };
        }
        const json = (await res.json()) as {
            data?: {
                data?: ProductDetail;
            };
        };
        const product = json?.data?.data;
        if (!product) {
            return { title: "Product Not Found | KTG Veda" };
        }
        const title = product.seo?.metaTitle || `${product.name} | KTG Veda`;
        const description = product.seo?.metaDescription ||
            product.description ||
            "Ayurvedic-inspired wellness formulation from KTG Veda.";
        return {
            title,
            description,
            alternates: {
                canonical: `/shop/${slug}`,
            },
            openGraph: {
                title,
                description,
                type: "website",
                images: product.images?.length
                    ? [{ url: product.images[0], alt: product.name }]
                    : [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: product.name }],
            },
            twitter: {
                card: "summary_large_image",
                title,
                description,
                images: product.images?.length ? [product.images[0]] : ["/images/og-image.jpg"],
            },
        };
    }
    catch {
        return {
            title: "Shop | KTG Veda",
            description: "Explore Ayurvedic-inspired wellness formulations from KTG Veda.",
        };
    }
}
async function ProductDetailLoader({ params }: PageProps) {
    const { slug } = await params;
    return <ProductDetailClient slug={slug}/>;
}
export default function ProductDetailPage({ params }: PageProps) {
    return (<Suspense fallback={<Spinner />}>
      <ProductDetailLoader params={params}/>
    </Suspense>);
}
