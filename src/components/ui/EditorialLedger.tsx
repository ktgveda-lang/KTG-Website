import { FadeIn } from "@/components/ui/Motion";

export interface EditorialLedgerItem {
  title: string;
  description: string;
}

interface EditorialLedgerProps {
  items: EditorialLedgerItem[];
  darkTheme?: boolean;
}

export function EditorialLedger({ items, darkTheme = false }: EditorialLedgerProps) {
  const borderClass = darkTheme
    ? "border-white/15 divide-white/15"
    : "border-[#DCE5D8] divide-[#DCE5D8]";
  const titleColor = darkTheme ? "text-white" : "text-[#174D32]";
  const descColor = darkTheme ? "text-[#E9F1E5]/85" : "text-[#4A5D52]";

  return (
    <div className={`border-t border-b divide-y ${borderClass}`}>
      {items.map((item, idx) => (
        <FadeIn key={item.title} delay={idx * 0.05}>
          <div className="py-6 sm:py-8 space-y-2">
            <h3 className={`font-display text-xl sm:text-2xl font-semibold ${titleColor}`}>
              {item.title}
            </h3>
            <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${descColor}`}>
              {item.description}
            </p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
