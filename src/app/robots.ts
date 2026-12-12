import type { MetadataRoute } from "next";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ktgveda.com").replace(/\/$/, "");
export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: [
                    "/",
                    "/about",
                    "/shop",
                    "/contact",
                    "/privacy-policy",
                    "/terms-of-service",
                    "/shipping-policy",
                    "/refund-policy",
                    "/llms.txt",
                ],
                disallow: [
                    "/account",
                    "/orders",
                    "/cart",
                    "/checkout",
                    "/login",
                    "/signup",
                    "/forgot-password",
                    "/reset-password",
                ],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
