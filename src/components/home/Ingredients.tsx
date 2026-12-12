"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Api } from "@/lib/api";
import { Container } from "@/components/ui/Container";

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
  const [activeIndex, setActiveIndex] = useState(0);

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
      } catch {
        // Keep section hidden on transient fetch error
      }
    };

    loadIngredients();
    return () => {
      active = false;
    };
  }, []);

  if (!ingredients.length) return null;

  const current = ingredients[activeIndex] || ingredients[0];
  const imgSrc =
    current.icon && (current.icon.startsWith("/") || current.icon.startsWith("http"))
      ? current.icon
      : "/images/hero-ayurveda.jpg";

  return (
    <section className="relative bg-white py-20 sm:py-28">
      <Container>
        {/* Left-Aligned Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
            05 / Natural Ingredients
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#174D32]">
            Botanical Goodness, Verified.
          </h2>
          <p className="mt-3 text-base text-[#4A5D52] leading-relaxed">
            Our blends are built from verified Ayurvedic herbs and seeds. Select any botanical
            below to inspect its role in our formulations.
          </p>
        </div>

        {/* Interactive 6 / 6 Specimen Explorer */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Active Botanical Specimen */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
              <Image
                src={imgSrc}
                alt={current.title}
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-contain p-3 transition-all duration-500"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#DCE5D8] pb-4">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                {current.title}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50] shrink-0">
                Herb 0{activeIndex + 1} / 0{ingredients.length}
              </span>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#4A5D52] leading-relaxed">
              {current.text}
            </p>
          </div>

          {/* Right Hairline Interactive Botanical Index */}
          <div className="lg:col-span-6 border-t border-[#DCE5D8] divide-y divide-[#DCE5D8]">
            {ingredients.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left py-5 px-4 sm:px-5 transition-colors flex items-start justify-between gap-4 cursor-pointer min-h-11 ${
                    isSelected
                      ? "bg-[#F8F5E9]"
                      : "bg-white hover:bg-[#F8F5E9]/50"
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-display text-sm font-semibold text-[#397A50] shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-xl sm:text-2xl font-semibold text-[#174D32]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm text-[#4A5D52] line-clamp-2">
                        {item.text}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-1 text-sm font-semibold transition-transform shrink-0 ${
                      isSelected ? "text-[#174D32] translate-x-1" : "text-[#4A5D52]/50"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
