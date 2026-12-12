import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";
export const metadata: Metadata = {
    title: "Shop | KTG Veda",
    description: "Explore Ayurvedic-inspired blood-sugar wellness products from KTG Veda.",
};
export default function ShopPage() {
    return <ShopView />;
}
