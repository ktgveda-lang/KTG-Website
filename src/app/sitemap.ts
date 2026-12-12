import type { MetadataRoute } from "next";
import { API_URL } from "@/lib/api";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ktgveda.com").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/shop",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/shipping-policy",
    "/refund-policy",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/shop" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.7,
    ...(route === ""
      ? { images: [`${SITE_URL}/images/hero-ayurveda-portrait.jpg`, `${SITE_URL}/images/og-image.jpg`] }
      : {}),
  }));

  try {
    const res = await fetch(`${API_URL}/products/public?limit=100`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = (await res.json()) as {
        data?: {
          data?: Array<{
            slug?: string;
            updatedAt?: string;
            images?: string[];
          }>;
        };
      };
      const products = json?.data?.data || [];
      for (const p of products) {
        if (p.slug) {
          const productImages = (p.images || [])
            .filter((img) => typeof img === "string" && (img.startsWith("http") || img.startsWith("/")))
            .map((img) => (img.startsWith("/") ? `${SITE_URL}${img}` : img));

          entries.push({
            url: `${SITE_URL}/shop/${p.slug}`,
            lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
            ...(productImages.length ? { images: productImages } : {}),
          });
        }
      }
    }
  } catch {
    // Keep static sitemap entries if backend is temporarily unreachable
  }

  return entries;
}
