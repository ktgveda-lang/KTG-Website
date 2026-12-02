"use client"

import { useEffect, useState } from "react"
import { Api } from "@/lib/api"
import { SectionHeading } from "@/components/ui/SectionHeading"
import Image from "next/image"

interface IngredientCard {
  title: string
  text: string
  icon?: string
}

interface Product {
  _id: string
  ingredientCards: IngredientCard[]
}

export default function Ingredients() {
  const [ingredients, setIngredients] = useState<IngredientCard[]>([])

  useEffect(() => {
    // Re‑use the featured products endpoint – it includes ingredientCards
    Api("get", "/products/featured")
      .then((data) => {
        const all = data?.data?.data?.flatMap((p) => p.ingredientCards || [])
        // Deduplicate by title
        const uniq: Record<string, IngredientCard> = {}
        all.forEach((c) => {
          if (c.title && !uniq[c.title]) uniq[c.title] = c
        })
        setIngredients(Object.values(uniq))
      })
      .catch((e) => console.error("Failed to load ingredients", e))
  }, [])

  if (!ingredients.length) return null

  return (
    <section className="py-20 bg-[#F8F5E9]">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Natural Ingredients"
          title="Botanical Goodness"
          description="Our blends are built from verified Ayurvedic herbs and seeds."
          align="center"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ingredients.map((c) => (
            <div key={c.title} className="p-5 rounded-xl border border-[#DCE5D8] bg-white">
              {/* Use a generic placeholder image – could be replaced with specific icons */}
              <div className="relative aspect-square w-full mb-4 rounded-md overflow-hidden bg-[#E9F1E5]">
                <Image
                  src="/images/hero-ayurveda.jpg"
                  alt={c.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#174D32] mb-2">{c.title}</h3>
              <p className="text-sm text-[#4A5D52]">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
