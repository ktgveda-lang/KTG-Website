import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms of Service for KTG Veda Ayurvedic Medicine and Herbal Wellness.",
};
export default function TermsOfServicePage() {
    return <PolicyPageView slug="terms-of-service" fallbackTitle="Terms of Service"/>;
}
