import { BrandMark } from "@/components/ui/Icons";

export default function Loading() {
  return (
    <section
      role="status"
      aria-label="Loading content"
      className="min-h-[65vh] flex flex-col items-center justify-center bg-[#F8F5E9] px-4 py-16"
    >
      <div className="relative flex items-center justify-center">
        <span className="absolute h-16 w-16 animate-ping rounded-full bg-[#E9F1E5] opacity-75" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCE5D8] bg-white text-[#174D32] shadow-sm">
          <BrandMark className="h-7 w-7 animate-pulse" />
        </div>
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#397A50]">
        Loading KTG Veda...
      </p>
    </section>
  );
}
