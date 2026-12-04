import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";

export const metadata: Metadata = {
  title: "About Us | KTG Veda",
  description:
    "Learn about KTG Veda's Ayurvedic philosophy, botanical sourcing, and commitment to everyday wellness.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
