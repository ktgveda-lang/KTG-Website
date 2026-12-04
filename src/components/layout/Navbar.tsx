"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/Container";
import { IconButton } from "@/components/ui/IconButton";
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/Icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F5E9]/95 backdrop-blur-md border-b border-[#DCE5D8] shadow-sm"
          : "bg-[#F8F5E9]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <Container>
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#174D32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397A50] rounded-lg"
          >
            <Image
              src="/images/icon-192.png"
              alt="KTG Veda Logo"
              width={40}
              height={40}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-contain border border-[#DCE5D8] bg-[#F4F2E8]"
              priority
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#174D32]">
                KTG Veda
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                    active ? "text-[#174D32]" : "text-[#4A5D52] hover:text-[#174D32]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#174D32]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <IconButton
              label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <SearchIcon className="h-5 w-5" />
            </IconButton>

            <IconButton
              label={isAuthenticated ? "My account" : "Sign in"}
              title={isAuthenticated ? "My Account" : "Sign In"}
              onClick={() => router.push(isAuthenticated ? "/account" : "/login")}
            >
              <UserIcon className="h-5 w-5" />
            </IconButton>

            <IconButton
              label="Shopping cart"
              title="Shopping Cart"
              onClick={() => router.push("/cart")}
              className="relative"
            >
              <CartIcon className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#174D32] px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </IconButton>

            <IconButton
              label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden"
            >
              {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </IconButton>
          </div>
        </div>

        {/* Visual Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#DCE5D8] py-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 max-w-xl mx-auto"
            >
              <input
                type="search"
                placeholder="Search Ayurvedic herbs, oils, or wellness formulations..."
                aria-label="Search products"
                className="w-full rounded-full border border-[#DCE5D8] bg-white px-4 py-2.5 text-base sm:text-sm text-[#15241C] placeholder:text-[#4A5D52]/70 outline-none focus:border-[#397A50] min-h-11"
              />
              <button
                type="submit"
                className="rounded-full bg-[#174D32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113B26] transition min-h-11 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#DCE5D8] bg-[#F8F5E9] ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0 border-t-transparent"
        }`}
      >
        <Container className="py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors min-h-11 flex items-center ${
                    active
                      ? "bg-[#E9F1E5] text-[#174D32]"
                      : "text-[#4A5D52] hover:bg-[#E9F1E5]/60 hover:text-[#174D32]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </Container>
      </div>
    </header>
  );
}
