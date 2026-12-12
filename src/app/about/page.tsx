import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Discover KTG Veda's Ayurvedic philosophy, small-batch botanical sourcing, and why we craft only two focused formulations for everyday wellness.",
  path: "/about",
  keywords: ["KTG Veda About", "KTG Veda Story", "Ayurvedic craftsmanship India"],
});

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About KTG Veda",
        url: `${SITE_URL}/about`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AboutPageView />
    </>
  );
}
