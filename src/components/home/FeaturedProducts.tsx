"use client"

import { useEffect, useState } from "react"
import { Api } from "@/lib/api"
import { ProductCard } from "@/components/ui/ProductCard"
import { SectionHeading } from "@/components/ui/SectionHeading"

interface Product {
  _id: string
  name: string
  slug: string
  description: string
  image: string
  price: number
  compareAtPrice?: number
  rating?: number
  reviewCount?: number
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Api<Product[]>("get", "/products/featured")
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((e) => {
        console.error(e)
        setError("Unable to load featured products.")
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="text-center py-8">Loading products…</p>
  if (error) return <p className="text-center py-8 text-red-600">{error}</p>

  return (
    <section className="py-16 bg-[#F8F5E9]">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Our Wellness Products"
          title="Featured Products"
          description="Premium Ayurvedic blends for blood‑sugar balance."
          align="center"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {products.map((p) => (
            <ProductCard
              key={p._id}
              id={p._id}
              name={p.name}
              description={p.description}
              // Use first image if available, otherwise fallback to hero image
              image={p.images?.[0] || "/images/hero-ayurveda.jpg"}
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
  )
}
