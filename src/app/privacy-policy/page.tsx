import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Read how KTG Veda collects, protects, and uses customer information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <PolicyPageView slug="privacy-policy" fallbackTitle="Privacy Policy" />;
}
