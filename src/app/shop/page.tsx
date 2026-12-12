import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shop Ayurvedic Formulations",
  description:
    "Explore KTG Veda's two signature Ayurvedic formulations crafted for daily blood-sugar wellness. Small-batch botanicals with pan-India delivery.",
  path: "/shop",
  keywords: [
    "KTG Veda Shop",
    "KTG Veda Products",
    "Jamun Beej Churna",
    "Karela Methi Beej Churna",
    "Ayurvedic blood sugar wellness",
  ],
});

export default function ShopPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Shop KTG Veda Ayurvedic Formulations",
        url: `${SITE_URL}/shop`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ShopView />
    </>
  );
}
