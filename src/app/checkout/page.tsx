import type { Metadata } from "next";
import { CheckoutView } from "@/components/shop/CheckoutView";
export const metadata: Metadata = {
    title: "Checkout | KTG Veda",
    description: "Complete your KTG Veda order securely with Razorpay or Cash on Delivery.",
};
export default function CheckoutPage() {
    return <CheckoutView />;
}
