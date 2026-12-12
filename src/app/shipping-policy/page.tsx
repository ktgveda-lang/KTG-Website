import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shipping Policy",
  description: "Learn about KTG Veda dispatch timelines, shipping charges, and pan-India delivery.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return <PolicyPageView slug="shipping-policy" fallbackTitle="Shipping Policy" />;
}
