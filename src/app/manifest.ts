import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "KTG Veda | Ayurvedic Wellness",
        short_name: "KTG Veda",
        description: "Rooted in Nature. Made for Wellness. Pure Ayurvedic formulations for everyday blood-sugar wellness.",
        start_url: "/",
        display: "standalone",
        background_color: "#F8F5E9",
        theme_color: "#174D32",
        icons: [
            {
                src: "/images/icon-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/images/icon-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
