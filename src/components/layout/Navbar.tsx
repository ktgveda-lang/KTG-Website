"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/Container";
import { IconButton } from "@/components/ui/IconButton";
import { CartIcon, CloseIcon, MenuIcon, UserIcon } from "@/components/ui/Icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setUserMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!userMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [userMenuOpen]);

  const firstName = user?.fullName?.trim().split(/\s+/)[0] || "Account";
  const initial = (user?.fullName?.trim().charAt(0) || "U").toUpperCase();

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
              <span className="font-display text-lg min-[360px]:text-xl sm:text-2xl font-semibold tracking-tight text-[#174D32] whitespace-nowrap">
                KTG Veda
              </span>
            </div>
          </Link>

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

          <div className="flex items-center gap-1 sm:gap-2">
            {isAuthenticated ? (
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-white/90 px-2.5 sm:px-3.5 py-1.5 text-sm font-medium text-[#174D32] hover:bg-[#E9F1E5] transition cursor-pointer min-h-10"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#174D32] text-xs font-semibold text-white">
                    {initial}
                  </span>
                  <span className="hidden sm:inline max-w-[110px] truncate">{firstName}</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#4A5D52] transition-transform ${
                      userMenuOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#DCE5D8] bg-white py-2 shadow-lg z-50"
                  >
                    <div className="px-4 py-2.5 border-b border-[#DCE5D8]">
                      <p className="text-sm font-semibold text-[#174D32] truncate">
                        {user?.fullName || "KTG Veda Member"}
                      </p>
                      {user?.email && (
                        <p className="text-xs text-[#4A5D52] truncate">{user.email}</p>
                      )}
                    </div>

                    <div className="py-1">
                      <Link
                        href="/account"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-[#15241C] hover:bg-[#F8F5E9] hover:text-[#174D32] transition-colors"
                      >
                        My Profile
                      </Link>
                      <Link
                        href="/orders"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-[#15241C] hover:bg-[#F8F5E9] hover:text-[#174D32] transition-colors"
                      >
                        My Orders
                      </Link>
                    </div>

                    <div className="border-t border-[#DCE5D8] pt-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setUserMenuOpen(false);
                          logout();
                          router.replace("/login");
                        }}
                        className="w-full text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <IconButton
                label="Sign in"
                title="Sign In"
                onClick={() => router.push("/login")}
              >
                <UserIcon className="h-5 w-5" />
              </IconButton>
            )}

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
      </Container>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE5D8] bg-[#F8F5E9]">
          <Container className="py-4">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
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
                        : "text-[#4A5D52] hover:bg-white/70 hover:text-[#174D32]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
