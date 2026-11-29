"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import {
  FacebookIcon,
  InstagramIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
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
    <div className="bg-[#F8F5E9]">
      {/* Compact Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DCE5D8] bg-[#174D32] py-8 sm:py-10 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('/images/hero-ayurveda.jpg')] bg-cover bg-center opacity-20"
        />
        <Container className="relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9F1E5]">
              <LeafIcon className="h-3.5 w-3.5 text-[#B7E4C7]" />
              <span>KTG Veda Support</span>
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              We&apos;re Here to Help
            </h1>
          </div>
        </Container>
      </section>

      {/* Main Content: Contact Info + Form */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Contact Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E5] text-[#174D32]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#174D32]">Contact Number</h3>
                  {info.contactPhone ? (
                    <a
                      href={`tel:${info.contactPhone}`}
                      className="mt-1 inline-block text-base text-[#397A50] font-medium hover:underline"
                    >
                      {info.contactPhone}
                    </a>
                  ) : (
                    <p className="mt-1 text-base text-[#4A5D52]">Configure phone in Admin Settings</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E5] text-[#174D32]">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#174D32]">Email Address</h3>
                  {info.contactEmail ? (
                    <a
                      href={`mailto:${info.contactEmail}`}
                      className="mt-1 inline-block text-base text-[#397A50] font-medium hover:underline break-all"
                    >
                      {info.contactEmail}
                    </a>
                  ) : (
                    <p className="mt-1 text-base text-[#4A5D52]">Configure email in Admin Settings</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E5] text-[#174D32]">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#174D32]">Office Address</h3>
                  {info.address ? (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-base text-[#4A5D52] hover:text-[#174D32] hover:underline leading-relaxed"
                    >
                      {info.address}
                    </a>
                  ) : (
                    <p className="mt-1 text-base text-[#4A5D52]">Configure address in Admin Settings</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs">
                <h3 className="text-base font-semibold text-[#174D32]">Business Hours</h3>
                <p className="mt-1 text-base text-[#4A5D52]">
                  {info.businessHours || "Configure business hours in Admin Settings"}
                </p>
              </div>

              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#397A50] px-5 py-4 text-base font-semibold text-white transition hover:bg-[#174D32]"
                >
                  Chat on WhatsApp ({info.whatsappNumber})
                </a>
              )}

              {/* Help & Configured Social Links */}
              <div className="rounded-2xl border border-[#DCE5D8] bg-white p-6 shadow-xs space-y-3">
                <h3 className="text-base font-semibold text-[#174D32]">Helpful Resources</h3>
                <div className="flex flex-wrap gap-4 text-sm font-medium text-[#397A50]">
                  <Link href="/shipping-policy" className="hover:underline">
                    Shipping Policy
                  </Link>
                  <Link href="/refund-policy" className="hover:underline">
                    Refund Policy
                  </Link>
                  <Link href="/privacy-policy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </div>

                {socials.length > 0 && (
                  <div className="pt-2 flex items-center gap-2.5">
                    {socials.map(({ name, href, Icon }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`KTG Veda ${name}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5D8] text-[#174D32] hover:bg-[#E9F1E5]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
