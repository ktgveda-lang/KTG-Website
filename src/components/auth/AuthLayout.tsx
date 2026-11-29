import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/Icons";
import { AuthIllustration } from "./AuthIllustration";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  illustrationHeadline?: string;
  illustrationSubtext?: string;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  illustrationHeadline,
  illustrationSubtext,
}: AuthLayoutProps) {
  return (
    <section className="min-h-screen bg-[#F8F5E9] px-4 py-6 sm:px-6 sm:py-10 lg:px-8 2xl:px-12 flex items-center justify-center">
      <div className="w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl overflow-hidden rounded-3xl border border-[#DCE5D8] bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12 animate-fade-up">
        {/* Left Botanical Panel */}
        <div className="lg:col-span-6 p-3 sm:p-4 lg:p-4 bg-white">
          <div className="h-full overflow-hidden rounded-2xl">
            <AuthIllustration
              headline={illustrationHeadline}
              subtext={illustrationSubtext}
            />
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-4 flex justify-start">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5D8] bg-[#F8F5E9]/70 px-3.5 py-1.5 text-xs font-semibold text-[#174D32] transition hover:bg-[#E9F1E5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Back to Home</span>
              </Link>
            </div>

            <div className="text-center">
              <Link
                href="/"
                aria-label="KTG Veda Home"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F1E5] text-[#174D32] transition hover:bg-[#dce9d6]"
              >
                <BrandMark className="h-7 w-7" />
              </Link>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174D32]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-[#4A5D52]">{subtitle}</p>
            </div>

            <div className="mt-7">{children}</div>

            {footer && (
              <div className="mt-6 text-center text-sm text-[#4A5D52]">{footer}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
