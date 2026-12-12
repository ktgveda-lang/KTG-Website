import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
export const metadata: Metadata = {
    title: "Refund Policy",
    description: "Refund Policy for KTG Veda Ayurvedic Medicine and Herbal Wellness.",
};
export default function RefundPolicyPage() {
    return <PolicyPageView slug="refund-policy" fallbackTitle="Refund Policy"/>;
}
