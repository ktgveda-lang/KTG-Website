import type { Metadata } from "next";
import { CartView } from "@/components/shop/CartView";
export const metadata: Metadata = {
    title: "Cart | KTG Veda",
    description: "Review your selected KTG Veda Ayurvedic formulations before checkout.",
};
export default function CartPage() {
    return <CartView />;
}
