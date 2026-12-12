import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund Policy",
  description: "Read KTG Veda's return, replacement, and refund policy for online orders.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return <PolicyPageView slug="refund-policy" fallbackTitle="Refund Policy" />;
}
