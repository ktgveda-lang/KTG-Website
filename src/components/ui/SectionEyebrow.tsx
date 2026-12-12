interface SectionEyebrowProps {
  children: React.ReactNode;
  darkTheme?: boolean;
  className?: string;
}

export function SectionEyebrow({
  children,
  darkTheme = false,
  className = "",
}: SectionEyebrowProps) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-[0.16em] ${
        darkTheme ? "text-[#E9F1E5]/85" : "text-[#397A50]"
      } ${className}`}
    >
      {children}
    </p>
  );
}
