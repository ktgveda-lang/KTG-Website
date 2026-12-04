"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCmsPageBySlug, type CmsPageData } from "@/services/cms";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckCircleIcon, LeafIcon } from "@/components/ui/Icons";
import { FadeIn, ImageReveal, StaggerGrid, StaggerItem } from "@/components/ui/Motion";
import {
  AyurvedicDivider,
  CornerBotanical,
  MandalaWatermark,
} from "@/components/ui/BotanicalDecor";

const PILLARS = [
  {
    title: "Classical Ayurvedic Roots",
    description:
      "Inspired by time-honored Ayurvedic principles that emphasize daily balance, mindful habits, and pure botanicals.",
  },
  {
    title: "Focused Two-Product Range",
    description:
      "Rather than overwhelming catalogs, we focus on two thoughtfully crafted formulations for everyday blood-sugar wellness.",
  },
  {
    title: "Honest Ingredient Transparency",
    description:
      "Every formulation is built around verified herbs and seeds with clear product information and responsible guidance.",
  },
];

const CRAFT_STEPS = [
  {
    step: "01",
    title: "Thoughtful Herb Selection",
    description:
      "We source botanical herbs and seeds chosen for their traditional place in classical Ayurvedic routines.",
  },
  {
    step: "02",
    title: "Small-Batch Preparation",
    description:
      "Each batch is prepared carefully in controlled quantities to preserve freshness, aroma, and consistency.",
  },
  {
    step: "03",
    title: "Clear Product Information",
    description:
      "Every label and product page shares straightforward details so you know exactly what goes into your daily ritual.",
  },
];

const COMMITMENTS = [
  "Focused on two dedicated blood-sugar wellness formulations",
  "No exaggerated claims — honest, everyday Ayurvedic support",
  "Responsive customer care for ordering and product enquiries",
  "Consistent quality checks across every small batch",
];

export function AboutPageView() {
  const [cmsPage, setCmsPage] = useState<CmsPageData | null>(null);

  useEffect(() => {
    let active = true;
    getCmsPageBySlug("about-us")
      .then((page) => {
        if (!active || !page?.content) return;
        const normalized = page.content.replace(/<[^>]+>/g, "").trim().toLowerCase();
        if (normalized && normalized !== "about uscoming soon." && !normalized.includes("coming soon")) {
          setCmsPage(page);
        }
      })
      .catch(() => null);

    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-[#F8F5E9] py-14 sm:py-20 border-b border-[#DCE5D8]">
        <MandalaWatermark className="absolute -right-28 -top-28 h-[400px] w-[400px] text-[#397A50]/10" />
        <CornerBotanical className="absolute -left-6 bottom-0 h-40 w-40 text-[#B89242]/15" />
        <Container className="relative grid gap-10 lg:grid-cols-12 items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4A5D52]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#174D32]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#174D32] font-semibold">About Us</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-[#E9F1E5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#174D32]">
              <LeafIcon className="h-3.5 w-3.5 text-[#397A50]" />
              <span>Our Story</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#174D32] leading-tight">
              {cmsPage?.title || "Rooted in Ayurveda, Crafted for Everyday Balance"}
            </h1>

            <p className="text-base sm:text-lg text-[#4A5D52] leading-relaxed">
              KTG Veda brings classical Ayurvedic wisdom and carefully selected botanical ingredients into simple, dependable daily wellness rituals.
            </p>
          </FadeIn>

          <div className="lg:col-span-6">
            <ImageReveal>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE5D8] ring-1 ring-[#B89242]/30 bg-[#E9F1E5] shadow-md">
                <Image
                  src="/images/hero-ayurveda.jpg"
                  alt="KTG Veda Ayurvedic herbs and botanical preparation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </ImageReveal>
          </div>
        </Container>
      </section>

      {/* 2. Philosophy & Pillars */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          {cmsPage?.content ? (
            <div
              className="prose prose-emerald max-w-3xl mx-auto text-[#4A5D52]"
              dangerouslySetInnerHTML={{ __html: cmsPage.content }}
            />
          ) : (
            <div className="space-y-12">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Mindful Wellness Without Shortcuts"
                description="At KTG Veda, we believe consistent daily wellness is built on purity, patience, and trust. Our small-batch formulations combine verified Ayurvedic herbs and seeds for thoughtful everyday support."
                align="center"
              />

              <div className="grid gap-6 md:grid-cols-3">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/50 p-6 space-y-3"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32]">
                      <CheckCircleIcon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#174D32]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4A5D52] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 3. How We Craft Every Blend */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-[#F8F5E9] border-y border-[#DCE5D8]">
        <MandalaWatermark className="absolute -left-28 top-1/2 -translate-y-1/2 h-[360px] w-[360px] text-[#B89242]/12" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Our Process"
            title="How We Craft Every Blend"
            description="From selecting traditional botanicals to delivering to your doorstep, every step prioritizes consistency."
            align="center"
          />
          <AyurvedicDivider className="mt-4" />

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {CRAFT_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-[#DCE5D8] bg-white p-7 space-y-3 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-block font-display text-3xl font-semibold text-[#397A50]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#174D32]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5D52] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* 4. Focused Range & Commitments */}
      <section className="py-16 sm:py-20 bg-white">
        <Container className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Why Two Formulations"
              title="Depth Over Volume"
              description="Instead of offering dozens of generic products, KTG Veda concentrates all our attention on two specialized blends designed around daily blood-sugar wellness."
              align="left"
            />
            <ul className="space-y-3 pt-2">
              {COMMITMENTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#4A5D52]">
                  <CheckCircleIcon className="h-5 w-5 text-[#397A50] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#DCE5D8] bg-[#174D32] p-8 sm:p-10 text-white space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9F1E5]">
              Experience KTG Veda
            </p>
            <h2 className="font-display text-3xl font-semibold leading-snug">
              Ready to Explore Our Two Signature Formulations?
            </h2>
            <p className="text-sm text-[#E9F1E5]/85 leading-relaxed">
              Visit our shop to review verified ingredient profiles, pricing, and product details, or reach out to our team with any questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button href="/shop" variant="secondary" size="lg">
                Explore Our Products
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:bg-white/10"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
