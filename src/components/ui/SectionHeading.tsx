import { FadeIn } from "@/components/ui/Motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <FadeIn className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#397A50]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#174D32]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-[#4A5D52] leading-relaxed">{description}</p>
      )}
    </FadeIn>
  );
}
