"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CookieBanner } from "./CookieBanner";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

const AUTH_ROUTES = ["/login", "/signup", "/forgot-password", "/reset-password"];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "";
  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isAuthPage) {
    return <main className="min-h-screen bg-[#F8F5E9]">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
