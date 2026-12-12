"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LeafIcon } from "@/components/ui/Icons";
export default function GlobalError({ error, reset, }: {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Application error:", error);
    }, [error]);
    return (<section className="min-h-[70vh] flex items-center justify-center bg-[#F8F5E9] py-16">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-[#DCE5D8] bg-white p-8 sm:p-12 text-center shadow-sm">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
            <LeafIcon className="h-3.5 w-3.5"/>
            <span>Something Went Wrong</span>
          </span>

          <h1 className="mt-5 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174D32]">
            We hit an unexpected pause
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4A5D52] leading-relaxed">
            Please try refreshing this section, or return to the KTG Veda home page.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => reset()} variant="primary" size="md">
              Try Again
            </Button>
            <Button href="/" variant="outline" size="md">
              Return Home
            </Button>
          </div>
        </div>
      </Container>
    </section>);
}
