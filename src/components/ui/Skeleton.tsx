import { Container } from "./Container";

export function SkeletonBox({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-[#E9F1E5]/80 ${className}`} />;
}

export function ProductGridSkeleton({ count = 2 }: { count?: number }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-[#DCE5D8] bg-white p-6 space-y-4"
        >
          <SkeletonBox className="aspect-[4/3] w-full rounded-xl" />
          <SkeletonBox className="h-6 w-2/3" />
          <SkeletonBox className="h-4 w-full" />
          <SkeletonBox className="h-4 w-4/5" />
          <div className="pt-3 flex gap-3">
            <SkeletonBox className="h-10 flex-1 rounded-full" />
            <SkeletonBox className="h-10 flex-1 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CardGridSkeleton({
  count = 6,
  columns = "md:grid-cols-2 lg:grid-cols-3",
}: {
  count?: number;
  columns?: string;
}) {
  return (
    <div className={`grid gap-6 ${columns}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-[#DCE5D8] bg-white p-5 space-y-3"
        >
          <SkeletonBox className="aspect-[4/3] w-full rounded-xl" />
          <SkeletonBox className="h-5 w-3/4" />
          <SkeletonBox className="h-4 w-full" />
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="bg-[#F8F5E9] py-14 sm:py-20" role="status" aria-label="Loading page">
      <Container className="space-y-12">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <SkeletonBox className="h-6 w-40 rounded-full" />
            <SkeletonBox className="h-12 w-full" />
            <SkeletonBox className="h-12 w-3/4" />
            <SkeletonBox className="h-5 w-5/6" />
            <div className="flex gap-3 pt-2">
              <SkeletonBox className="h-12 w-40 rounded-full" />
              <SkeletonBox className="h-12 w-40 rounded-full" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <SkeletonBox className="aspect-[4/3] w-full rounded-3xl" />
          </div>
        </div>
        <ProductGridSkeleton count={2} />
      </Container>
    </div>
  );
}
