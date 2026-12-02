
"use client"

import { useEffect, useState } from "react"
import { Api } from "@/lib/api"
import { ProductCard } from "@/components/ui/ProductCard"
import { SectionHeading } from "@/components/ui/SectionHeading"
import CenteredToast from "@/components/ui/CenteredToast"

interface Product {
  _id: string
  name: string
  slug: string
  description: string
  image?: string
  images?: string[]
  price: number
  compareAtPrice?: number
  rating?: number
  reviewCount?: number
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [toast, setToast] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await Api("get", "/products/featured")
        setProducts(data?.data?.data || [])
      } catch (error) {
        console.error("Failed to fetch featured products:", error)

        setError("Unable to load featured products.")
        setToast({
          type: "error",
          message: "Failed to load featured products. Please try again.",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  return (
    <>
      {toast && (
        <CenteredToast
          type={toast.type}
          message={toast.message}
        />
      )}

      {loading ? (
        <p className="py-8 text-center">Loading products…</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : (
        <section className="bg-[#F8F5E9] py-16">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Our Wellness Products"
              title="Featured Products"
              description="Premium Ayurvedic blends for blood-sugar balance."
              align="center"
            />

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {products.map((p) => (
                <ProductCard
                  key={p._id}
                  id={p._id}
                  name={p.name}
                  description={p.description}
                  image={p.images?.[0] || p.image || "/images/hero-ayurveda.jpg"}
                  price={p.price}
                  originalPrice={p.compareAtPrice}
                  rating={p.rating}
                  reviewCount={p.reviewCount}
                  href={`/products/${p.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
