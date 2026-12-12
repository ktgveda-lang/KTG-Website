import type { Metadata } from "next";
import { ContactPageView } from "@/components/contact/ContactPageView";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Reach the KTG Veda wellness support team via message, email, phone, or WhatsApp for order updates, product guidance, and enquiries.",
  path: "/contact",
  keywords: ["KTG Veda Contact", "KTG Veda Support", "KTG Veda WhatsApp"],
});

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact KTG Veda",
        url: `${SITE_URL}/contact`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact Us", path: "/contact" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ContactPageView />
    </>
  );
}
