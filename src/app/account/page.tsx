"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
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
      <section className="min-h-[60vh] flex items-center justify-center bg-[#F8F5E9] px-4 py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#E9F1E5] border-t-[#174D32]" />
      </section>
    );
  }

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <section className="bg-[#F8F5E9] py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#DCE5D8] pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                My Account
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold text-[#174D32]">
                Welcome, {user.fullName}
              </h1>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Sign Out
            </Button>
          </div>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Full Name</dt>
              <dd className="font-medium text-[#15241C]">{user.fullName}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Email Address</dt>
              <dd className="font-medium text-[#15241C]">{user.email}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Mobile Number</dt>
              <dd className="font-medium text-[#15241C]">{user.phone || "Not provided"}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#4A5D52]">Account Role</dt>
              <dd className="font-semibold uppercase text-[#174D32]">{user.role}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
