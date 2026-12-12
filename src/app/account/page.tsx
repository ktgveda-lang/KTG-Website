"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SkeletonBox } from "@/components/ui/Skeleton";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { useAuth } from "@/context/AuthContext";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login?next=/account");
    }
  }, [loading, isAuthenticated, router]);

  if (loading || !isAuthenticated || !user) {
    return (
      <section className="bg-[#F8F5E9] py-14 sm:py-20">
        <Container className="space-y-8">
          <SkeletonBox className="h-10 w-64" />
          <SkeletonBox className="h-64 max-w-2xl rounded-2xl" />
        </Container>
      </section>
    );
  }

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <div>
      <section className="bg-[#F8F5E9] pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#DCE5D8]">
        <Container>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "My Profile" }]}
            className="pb-4 border-b border-[#DCE5D8]"
          />

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <SectionEyebrow>My Profile</SectionEyebrow>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#174D32]">
                Welcome, {user.fullName || "Member"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/orders" variant="primary" size="md">
                View My Orders
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="md" onClick={handleLogout}>
                Sign Out
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20 min-h-[48vh]">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <SectionEyebrow>Account Details</SectionEyebrow>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#174D32]">
                Personal Information
              </h2>
              <p className="text-sm text-[#4A5D52] leading-relaxed">
                Your registered KTG Veda profile details used for orders and account access.
              </p>
            </div>

            <dl className="lg:col-span-8 border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
              <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                  Full Name
                </dt>
                <dd className="font-medium text-base text-[#15241C]">
                  {user.fullName || "—"}
                </dd>
              </div>
              <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                  Email Address
                </dt>
                <dd className="font-medium text-base text-[#15241C] break-all">
                  {user.email || "—"}
                </dd>
              </div>
              <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                  Mobile Number
                </dt>
                <dd className="font-medium text-base text-[#15241C]">
                  {user.phone || "Not provided"}
                </dd>
              </div>
              <div className="py-5 flex items-center justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D52]">
                  Account Role
                </dt>
                <dd className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174D32]">
                  {user.role}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </div>
  );
}
