"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCmsPageBySlug, type CmsPageData } from "@/services/cms";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EditorialLedger, type EditorialLedgerItem } from "@/components/ui/EditorialLedger";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { FadeIn, ImageReveal } from "@/components/ui/Motion";

const CRAFT_STAGES: EditorialLedgerItem[] = [
  {
    title: "Ingredient Sourcing",
    description:
      "We begin with botanicals—seeds, roots, and leaves—sourced for their classical place in traditional Ayurvedic routines rather than convenience or bulk pricing.",
  },
  {
    title: "Botanical Selection",
    description:
      "Every raw herb is inspected for aroma, cleanliness, and natural maturity before it is ever approved for blending.",
  },
  {
    title: "Traditional Preparation",
    description:
      "We respect slow, classical preparation methods that preserve the integrity of whole botanicals without harsh chemical shortcuts.",
  },
  {
    title: "Small-Batch Rhythm",
    description:
      "Instead of warehousing massive runs for months, we prepare controlled small batches so what reaches your home is fresh and consistent.",
  },
  {
    title: "Honest Quality Checks",
    description:
      "Every batch undergoes visual, sensory, and weight verification—and we publish clear ingredient details so nothing is hidden behind vague labels.",
  },
  {
    title: "Protective Packaging & Care",
    description:
      "Sealed carefully to protect botanical potency in transit, and backed by responsive human support from dispatch to delivery.",
  },
];

const TRANSPARENCY_PILLARS = [
  {
    label: "Ingredient Honesty",
    body: "No synthetic fillers, no artificial flavoring, and no hidden 'proprietary' smoke screens. Every verified herb in our blends is named openly.",
  },
  {
    label: "Responsible Guidance",
    body: "We never make miracle cure claims. Our formulations are crafted to support mindful everyday blood-sugar wellness alongside balanced food and movement.",
  },
  {
    label: "Human Support",
    body: "When you have a question about an order, a delivery, or what is inside a jar, you reach real people who care about your routine—not automated scripts.",
  },
];

export function AboutPageView() {
  const [cmsPage, setCmsPage] = useState<CmsPageData | null>(null);

  useEffect(() => {
    let active = true;
    getCmsPageBySlug("about-us")
      .then((page) => {
        if (!active || !page?.content) return;
        const normalized = page.content.replace(/<[^>]+>/g, "").trim().toLowerCase();
        if (
          normalized &&
          normalized !== "about uscoming soon." &&
          !normalized.includes("coming soon")
        ) {
          setCmsPage(page);
        }
      })
      .catch(() => null);

    return () => {
      active = false;
    };
  }, []);

  return (
    <article>
      {/* ACT I — Text-First Editorial Manifesto Opening */}
      <section className="bg-[#F8F5E9] pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#DCE5D8]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5D8] pb-4">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
            <span className="hidden sm:inline text-sm font-semibold uppercase tracking-[0.16em] text-[#397A50]">
              KTG Veda &middot; Provenance &amp; Philosophy
            </span>
          </div>

          <div className="mt-10 sm:mt-16 max-w-5xl">
            <h1 className="font-display text-[2.25rem] min-[375px]:text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-[#174D32] leading-[1.04]">
              {cmsPage?.title ||
                "We refused to build another crowded shelf of empty wellness promises."}
            </h1>
          </div>

          <div className="mt-8 sm:mt-10 lg:ml-auto lg:max-w-xl">
            <p className="text-base sm:text-lg text-[#4A5D52] leading-relaxed">
              KTG Veda began with a quiet frustration—and a simple conviction: people navigating
              daily blood-sugar wellness deserve honesty, patience, and formulations they can
              understand at a glance.
            </p>
          </div>

          <div className="mt-12 sm:mt-16">
            <ImageReveal immediate>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
                <Image
                  src="/images/hero-ayurveda.jpg"
                  alt="KTG Veda Ayurvedic herbs and traditional botanical preparation"
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </ImageReveal>
          </div>
        </Container>
      </section>

      {/* ACT II — The Beginning & The Problem */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
              <SectionEyebrow>Why We Started</SectionEyebrow>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32] leading-tight">
                Too much noise. Too little patience.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6 text-base sm:text-lg text-[#4A5D52] leading-relaxed max-w-2xl">
              {cmsPage?.content ? (
                <div
                  className="prose prose-emerald max-w-none text-[#4A5D52]"
                  dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(cmsPage.content) }}
                />
              ) : (
                <>
                  <p>
                    Anyone searching for natural blood-sugar support today quickly runs into the
                    same wall: loud labels, exaggerated guarantees, and brands selling dozens of
                    nearly identical bottles just to fill a catalog.
                  </p>
                  <p>
                    Ayurveda was never meant to feel like that. Classical Ayurvedic practice is
                    built on restraint, daily rhythm, and knowing every herb you put into your
                    body.
                  </p>
                  <p className="text-[#174D32] font-medium">
                    So we asked a different question: what if we stripped everything down to only
                    what we could craft with complete care, transparency, and consistency?
                  </p>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ACT III — A Note From the Makers */}
      <section className="bg-[#174D32] text-white py-24 sm:py-32">
        <Container>
          <FadeIn className="mx-auto max-w-3xl space-y-8">
            <SectionEyebrow darkTheme>A Note From the Makers</SectionEyebrow>

            <blockquote className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.2] text-[#F8F5E9]">
              &ldquo;We didn&rsquo;t want to launch twenty products and hope one worked. We
              wanted to stand behind two formulations so completely that we could explain every
              single seed inside the jar.&rdquo;
            </blockquote>

            <div className="space-y-5 pt-4 border-t border-white/15 text-sm sm:text-base text-[#E9F1E5]/85 leading-relaxed">
              <p>
                When we started KTG Veda, our goal was never speed or scale for its own sake.
                We watched friends and family struggle to stick with complicated routines filled
                with synthetic additives and confusing claims.
              </p>
              <p>
                We chose to start small—working in measured batches, verifying every botanical
                ingredient, and speaking honestly about what Ayurveda is: a calm, consistent
                companion to mindful meals, movement, and everyday care.
              </p>
              <p className="pt-2 font-display text-lg text-[#F8F5E9]">
                &mdash; The KTG Veda Team
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ACT IV — Depth Over Volume */}
      <section className="bg-[#F8F5E9] py-20 sm:py-28 border-b border-[#DCE5D8]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <SectionEyebrow>Why Only Two Products</SectionEyebrow>
              <p className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#174D32] leading-tight">
                Two signature formulations. Nothing more.
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-[#DCE5D8] pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0 space-y-5">
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#174D32] leading-snug">
                Depth over volume is how trust is earned.
              </h2>
              <p className="text-base text-[#4A5D52] leading-relaxed">
                Maintaining a catalog of fifty products splits attention, compromises freshness,
                and forces marketing teams to invent differences that do not exist.
              </p>
              <p className="text-base text-[#4A5D52] leading-relaxed">
                By dedicating KTG Veda exclusively to two complementary blood-sugar wellness
                formulations, every ounce of sourcing rigor, batch care, and customer support
                goes directly into what you actually take every morning and evening.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ACT V — Craftsmanship Journey */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <SectionEyebrow>From Seed to Jar</SectionEyebrow>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32] leading-tight">
                  How care becomes a finished blend.
                </h2>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-[#DCE5D8] bg-[#F8F5E9]">
                <Image
                  src="/images/hero-ayurveda-portrait.jpg"
                  alt="Small-batch Ayurvedic formulation craft at KTG Veda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <EditorialLedger items={CRAFT_STAGES} />
            </div>
          </div>
        </Container>
      </section>

      {/* ACT VI — Open Transparency Ledger */}
      <section className="bg-[#E9F1E5]/45 py-20 sm:py-24 border-y border-[#DCE5D8]">
        <Container>
          <SectionEyebrow>Our Unspoken Standard</SectionEyebrow>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {TRANSPARENCY_PILLARS.map((item) => (
              <div key={item.label} className="border-t border-[#174D32]/25 pt-5 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  {item.label}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ACT VII — Quiet Editorial Closing & Invitation */}
      <section className="bg-[#F8F5E9] py-24 sm:py-32">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-8">
            <SectionEyebrow>An Invitation</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#174D32] leading-[1.12]">
              Wellness is built in the quiet decision to care for yourself—morning after
              morning.
            </h2>
            <p className="text-base text-[#4A5D52] leading-relaxed max-w-xl mx-auto">
              Whenever you are ready, explore our two formulations in full detail or write to
              our team with any question on your mind.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#174D32] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#113B26] transition min-h-12"
              >
                Explore Both Formulations
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-8 hover:decoration-[#174D32] transition-colors min-h-11 px-2"
              >
                Write to Our Team
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
