import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandMark, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NewsletterForm } from "./NewsletterForm";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export function Footer() {
  return (
    <footer className="bg-[#174D32] text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="h-8 w-8 text-[#E9F1E5]" />
              <span className="font-display text-2xl font-semibold tracking-tight">
                KTG Veda
              </span>
            </Link>
            <p className="max-w-sm text-sm text-[#E9F1E5]/85 leading-relaxed">
              Rooted in classical Ayurvedic wisdom, KTG Veda crafts pure, small-batch herbal formulations for mindful everyday wellness.
            </p>

            {/* Visual-only Newsletter UI */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
                Join Our Wellness Journal
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
              Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9F1E5]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MailIcon className="h-4 w-4 mt-0.5 shrink-0 text-[#E9F1E5]" />
                <span>care@ktgveda.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="h-4 w-4 mt-0.5 shrink-0 text-[#E9F1E5]" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="h-4 w-4 mt-0.5 shrink-0 text-[#E9F1E5]" />
                <span>Herbal Wellness House, Jaipur, Rajasthan</span>
              </li>
            </ul>

            <div className="pt-2">
              <SocialLinks variant="dark" />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>&copy; 2026 KTG Veda. All rights reserved.</p>
          <p>Crafted with pure botanical integrity.</p>
        </div>
      </Container>
    </footer>
  );
}
