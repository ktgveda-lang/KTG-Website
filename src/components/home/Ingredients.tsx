"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/ui/Motion";
import { AyurvedicDivider, CornerBotanical } from "@/components/ui/BotanicalDecor";

interface IngredientCard {
  title: string;
  text: string;
  icon?: string;
}

interface ProductWithIngredients {
  _id: string;
  ingredientCards?: IngredientCard[];
}

interface ProductsResponse {
  data?: {
    data?: ProductWithIngredients[];
  };
}

export default function Ingredients() {
  const [ingredients, setIngredients] = useState<IngredientCard[]>([]);

  useEffect(() => {
    let active = true;

    const loadIngredients = async () => {
      try {
        const [featuredRes, publicRes] = await Promise.all([
          Api<ProductsResponse>("get", "/products/featured", undefined, { token: null }).catch(
            () => null,
          ),
          Api<ProductsResponse>("get", "/products/public?limit=10", undefined, {
            token: null,
          }).catch(() => null),
        ]);

        const products = [
          ...(featuredRes?.data?.data || []),
          ...(publicRes?.data?.data || []),
        ];

        const all = products.flatMap((p) => p.ingredientCards || []);
        const uniq: Record<string, IngredientCard> = {};
        for (const c of all) {
          const key = c.title?.trim();
          if (key && !uniq[key]) {
            uniq[key] = c;
          }
          if (Object.keys(uniq).length >= 6) break;
        }

        if (active) {
          setIngredients(Object.values(uniq).slice(0, 6));
        }
      } catch (e) {
        console.error("Failed to load ingredients", e);
      }
    };

    loadIngredients();
    return () => {
      active = false;
    };
  }, []);

  if (!ingredients.length) return null;

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-[#F8F5E9]">
      <CornerBotanical className="absolute -left-6 top-6 h-40 w-40 text-[#397A50]/12" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Natural Ingredients"
          title="Botanical Goodness"
          description="Our blends are built from verified Ayurvedic herbs and seeds."
          align="center"
        />
        <AyurvedicDivider className="mt-4" />
        <StaggerGrid className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ingredients.map((c) => {
            const imgSrc =
              c.icon && (c.icon.startsWith("/") || c.icon.startsWith("http"))
                ? c.icon
                : "/images/hero-ayurveda.jpg";

            return (
              <StaggerItem key={c.title}>
                <article className="group h-full p-5 rounded-2xl border border-[#DCE5D8] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="relative aspect-[4/3] w-full mb-4 rounded-xl overflow-hidden bg-[#E9F1E5]">
                    <Image
                      src={imgSrc}
                      alt={c.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#174D32] mb-2">
                    {c.title}
                  </h3>
                  <p className="text-sm text-[#4A5D52] leading-relaxed">{c.text}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
