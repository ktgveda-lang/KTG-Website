"use client";
import { useEffect, useState } from "react";
import sanitizeHtml from "sanitize-html";
import { Container } from "@/components/ui/Container";
import { LeafIcon } from "@/components/ui/Icons";
import { getCmsPageBySlug, type CmsPageData } from "@/services/cms";
interface PolicyPageViewProps {
    slug: string;
    fallbackTitle: string;
}
export function PolicyPageView({ slug, fallbackTitle }: PolicyPageViewProps) {
    const [page, setPage] = useState<CmsPageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        let active = true;
        getCmsPageBySlug(slug)
            .then((data) => {
            if (active)
                setPage(data);
        })
            .catch((err) => {
            if (active)
                setError(err instanceof Error ? err.message : "Could not load policy content.");
        })
            .finally(() => {
            if (active)
                setLoading(false);
        });
        return () => {
            active = false;
        };
    }, [slug]);
    const cleanHtml = page?.content
        ? sanitizeHtml(page.content, {
            allowedTags: [
                "h1",
                "h2",
                "h3",
                "h4",
                "p",
                "br",
                "ul",
                "ol",
                "li",
                "strong",
                "b",
                "em",
                "i",
                "u",
                "a",
                "blockquote",
                "table",
                "thead",
                "tbody",
                "tr",
                "th",
                "td",
                "span",
            ],
            allowedAttributes: {
                a: ["href", "target", "rel"],
            },
        })
        : "";
    const updatedDate = page?.updatedAt
        ? new Date(page.updatedAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : null;
    return (<div className="bg-[#F8F5E9] min-h-[70vh]">
      <section className="relative overflow-hidden border-b border-[#DCE5D8] bg-[#174D32] py-8 sm:py-10 text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[url('/images/hero-ayurveda.jpg')] bg-cover bg-center opacity-20"/>
        <Container className="relative">
          <div className="mx-auto max-w-6xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9F1E5]">
              <LeafIcon className="h-3.5 w-3.5 text-[#B7E4C7]"/>
              <span>KTG Veda Policy</span>
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {page?.title || fallbackTitle}
            </h1>
            {updatedDate && (<p className="mt-2 text-xs sm:text-sm text-[#E9F1E5]/85">
                Last updated: {updatedDate}
              </p>)}
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-6xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 shadow-sm">
            {loading ? (<div className="space-y-4">
                <div className="h-6 w-48 animate-pulse rounded bg-[#E9F1E5]"/>
                <div className="h-4 w-full animate-pulse rounded bg-[#E9F1E5]"/>
                <div className="h-4 w-5/6 animate-pulse rounded bg-[#E9F1E5]"/>
                <div className="h-4 w-4/6 animate-pulse rounded bg-[#E9F1E5]"/>
              </div>) : error ? (<p className="text-base text-red-700">{error}</p>) : (<article className="text-base text-[#15241C] leading-relaxed space-y-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#174D32] [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#174D32] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5 [&_a]:text-[#397A50] [&_a]:underline" dangerouslySetInnerHTML={{ __html: cleanHtml }}/>)}
          </div>
        </Container>
      </section>
    </div>);
}
