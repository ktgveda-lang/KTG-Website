import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ktgveda.com").replace(/\/$/, "");
const displayFont = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
    variable: "--font-display",
});
const sansFont = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-sans",
});
export const viewport: Viewport = {
    themeColor: "#174D32",
    width: "device-width",
    initialScale: 1,
};
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
        template: "%s | KTG Veda",
    },
    description: "Rooted in Nature. Made for Wellness. KTG Veda crafts pure, small-batch Ayurvedic formulations for everyday blood-sugar wellness.",
    keywords: [
        "KTG Veda",
        "KTG Veda Ayurveda",
        "Ayurvedic medicine",
        "herbal wellness",
        "KTG Veda Blood Sugar",
        "KTG Veda Wellness",
        "KTG Veda Diabetes Support",
        "Ayurveda India",
        "natural remedies",
    ],
    appleWebApp: {
        capable: true,
        title: "KTG Veda",
        statusBarStyle: "default",
    },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: SITE_URL,
        siteName: "KTG Veda",
        title: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
        description: "Rooted in Nature. Made for Wellness. Authentic Ayurvedic formulations crafted in India.",
        images: [
            {
                url: "/images/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "KTG Veda – Rooted in Nature. Made for Wellness.",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
        description: "Rooted in Nature. Made for Wellness. Authentic Ayurvedic formulations crafted in India.",
        images: ["/images/og-image.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
};
export default function RootLayout({ children, }: Readonly<{
    children: React.ReactNode;
}>) {
    const orgSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: "KTG Veda",
                url: SITE_URL,
                logo: `${SITE_URL}/images/ktg-veda-logo.jpg`,
                sameAs: ["https://www.instagram.com/ktgveda/"],
                contactPoint: {
                    "@type": "ContactPoint",
                    email: "ktgveda@gmail.com",
                    contactType: "customer service",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi"],
                },
                description: "Ayurvedic wellness brand crafting two specialized small-batch botanical formulations for blood-sugar wellness in India.",
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: "KTG Veda",
                url: SITE_URL,
                inLanguage: "en-IN",
                publisher: { "@id": `${SITE_URL}/#organization` },
            },
        ],
    };
    return (<html lang="en-IN" className={`${displayFont.variable} ${sansFont.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://res.cloudinary.com"/>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous"/>
        <link rel="dns-prefetch" href="https://ktg-backend.onrender.com"/>
        <link rel="preconnect" href="https://ktg-backend.onrender.com" crossOrigin="anonymous"/>
      </head>
      <body className="min-h-screen bg-[#F8F5E9] text-[#15241C]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}/>
        <AuthProvider>
          <CartProvider>
            <MotionProvider>
              <SiteShell>{children}</SiteShell>
            </MotionProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>);
}
