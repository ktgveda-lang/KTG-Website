"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/ui/Icons";
import {
  getPublicContactSettings,
  type PublicContactSettings,
} from "@/services/contact";

export default function ContactPage() {
  const [info, setInfo] = useState<PublicContactSettings>({});

  useEffect(() => {
    getPublicContactSettings()
      .then((data) => setInfo(data || {}))
      .catch(() => {});
  }, []);

  const whatsappDigits = String(info.whatsappNumber || "").replace(/\D/g, "");
  const mapsUrl = info.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address)}`
    : "";

  const socials = [
    { name: "Instagram", href: info.socialLinks?.instagram, Icon: InstagramIcon },
    { name: "Facebook", href: info.socialLinks?.facebook, Icon: FacebookIcon },
    { name: "YouTube", href: info.socialLinks?.youtube, Icon: YouTubeIcon },
  ].filter((s) => Boolean(s.href));

  return (
    <div>
      {/* A. Warm Editorial Opening */}
      <section className="bg-[#F8F5E9] pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#DCE5D8]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5D8] pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#397A50]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[#4A5D52]">
                <li>
                  <Link href="/" className="hover:text-[#174D32]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#174D32]">Contact</li>
              </ol>
            </nav>
            <span className="hidden sm:inline">Personal Concierge &middot; Reply in ~24 hrs</span>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#174D32] leading-[1.06]">
                Real people read every message.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                Questions about our two formulations, your daily routine, or an existing order are
                always welcome. Support at KTG Veda is personal—never outsourced to bots.
              </p>

              {/* Mobile-first Direct Actions */}
              <div className="flex flex-wrap items-center gap-3 lg:hidden">
                {whatsappDigits && (
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#174D32] px-5 py-2.5 text-xs font-semibold text-white min-h-11 inline-flex items-center"
                  >
                    Chat on WhatsApp
                  </a>
                )}
                {info.contactPhone && (
                  <a
                    href={`tel:${info.contactPhone}`}
                    className="rounded-full border border-[#174D32] px-5 py-2.5 text-xs font-semibold text-[#174D32] min-h-11 inline-flex items-center"
                  >
                    Call {info.contactPhone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* B. Main Content: Form First on Mobile, Editorial Directory Alongside on Desktop */}
      <section className="bg-white py-14 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Calm Minimalist Form (First on mobile, Right 7 Cols on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <ContactForm />
            </div>

            {/* Single Hairline-Divided Editorial Directory (Second on mobile, Left 5 Cols on desktop) */}
            <aside className="order-2 lg:order-1 lg:col-span-5 lg:sticky lg:top-28 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                  Reach KTG Veda
                </h2>
              </div>

              <dl className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
                {info.contactPhone && (
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                      Phone
                    </dt>
                    <dd className="text-right">
                      <a
                        href={`tel:${info.contactPhone}`}
                        className="text-sm sm:text-base font-medium text-[#174D32] hover:underline"
                      >
                        {info.contactPhone}
                      </a>
                    </dd>
                  </div>
                )}

                {info.contactEmail && (
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                      Email
                    </dt>
                    <dd className="text-right break-all">
                      <a
                        href={`mailto:${info.contactEmail}`}
                        className="text-sm sm:text-base font-medium text-[#174D32] hover:underline"
                      >
                        {info.contactEmail}
                      </a>
                    </dd>
                  </div>
                )}

                {whatsappDigits && (
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                      WhatsApp
                    </dt>
                    <dd className="text-right">
                      <a
                        href={`https://wa.me/${whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-semibold text-[#397A50] underline underline-offset-4 hover:text-[#174D32]"
                      >
                        Message {info.whatsappNumber} &rarr;
                      </a>
                    </dd>
                  </div>
                )}

                {info.businessHours && (
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                      Hours
                    </dt>
                    <dd className="text-right text-sm text-[#15241C]">
                      {info.businessHours}
                    </dd>
                  </div>
                )}

                {info.address && (
                  <div className="py-4 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52] shrink-0">
                      Address
                    </dt>
                    <dd className="text-right text-sm text-[#4A5D52] max-w-xs">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#174D32] hover:underline leading-relaxed"
                      >
                        {info.address}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              {/* Quick Self-Service Shortcuts */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#397A50]">
                  Quick Answers
                </p>
                <div className="flex flex-col gap-2 text-sm text-[#174D32]">
                  <Link
                    href="/account"
                    className="inline-flex items-center justify-between py-1.5 border-b border-[#DCE5D8]/70 hover:text-[#397A50]"
                  >
                    <span>Track an existing order</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/shipping-policy"
                    className="inline-flex items-center justify-between py-1.5 border-b border-[#DCE5D8]/70 hover:text-[#397A50]"
                  >
                    <span>Dispatch &amp; shipping timelines</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/refund-policy"
                    className="inline-flex items-center justify-between py-1.5 border-b border-[#DCE5D8]/70 hover:text-[#397A50]"
                  >
                    <span>Returns &amp; refund guidance</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="flex items-center gap-3 pt-2">
                  {socials.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`KTG Veda ${name}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE5D8] text-[#174D32] hover:bg-[#E9F1E5] transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
