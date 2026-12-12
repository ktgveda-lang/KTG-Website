import type { Metadata } from "next";
import { PolicyPageView } from "@/components/legal/PolicyPageView";
export const metadata: Metadata = {
    title: "Shipping Policy",
    description: "Shipping Policy for KTG Veda Ayurvedic Medicine and Herbal Wellness.",
};
export default function ShippingPolicyPage() {
    return <PolicyPageView slug="shipping-policy" fallbackTitle="Shipping Policy"/>;
}
