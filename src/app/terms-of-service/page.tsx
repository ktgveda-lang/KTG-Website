import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "Review the terms and conditions governing purchases and use of KTG Veda.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return <PolicyPageView slug="terms-of-service" fallbackTitle="Terms of Service" />;
}
