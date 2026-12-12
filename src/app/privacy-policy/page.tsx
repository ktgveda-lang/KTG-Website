import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy Policy for KTG Veda Ayurvedic Medicine and Herbal Wellness.",
};
export default function PrivacyPolicyPage() {
    return <PolicyPageView slug="privacy-policy" fallbackTitle="Privacy Policy"/>;
}
