import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export interface SpecEntry {
  label: string;
  value: string;
}

interface ProductSpecificationsListProps {
  specs: SpecEntry[];
  eyebrow?: string;
  title?: string;
}

export function ProductSpecificationsList({
  specs,
  eyebrow = "Technical Sheet",
  title = "Specifications",
}: ProductSpecificationsListProps) {
  if (!specs.length) return null;

  return (
    <div className="space-y-6">
      <div>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
          {title}
        </h2>
      </div>

      <dl className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="py-4 flex items-center justify-between gap-4 text-sm sm:text-base"
          >
            <dt className="text-[#4A5D52]">{spec.label}</dt>
            <dd className="font-semibold text-[#174D32] text-right">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
