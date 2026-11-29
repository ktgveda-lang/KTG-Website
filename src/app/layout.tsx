import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AuthProvider } from "@/context/AuthContext";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
    template: "%s | KTG Veda",
  },
  description:
    "KTG Veda crafts pure, classical Ayurvedic formulations and natural herbal wellness remedies for mindful everyday balance.",
  keywords: [
    "KTG Veda",
    "Ayurvedic medicine",
    "herbal wellness",
    "Ayurveda",
    "natural remedies",
    "botanical skincare",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "KTG Veda",
    title: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
    description:
      "Authentic Ayurvedic formulations and thoughtfully sourced herbal wellness remedies.",
    images: [
      {
        url: "/images/hero-ayurveda.jpg",
        width: 1200,
        height: 630,
        alt: "KTG Veda Ayurvedic Apothecary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KTG Veda | Ayurvedic Medicine & Herbal Wellness",
    description:
      "Authentic Ayurvedic formulations and thoughtfully sourced herbal wellness remedies.",
    images: ["/images/hero-ayurveda.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KTG Veda",
    url: SITE_URL,
    description:
      "Ayurvedic medicine and herbal wellness brand crafting small-batch botanical formulations.",
  };

  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen bg-[#F8F5E9] text-[#15241C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
