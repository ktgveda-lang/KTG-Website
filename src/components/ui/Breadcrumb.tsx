import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  darkTheme?: boolean;
  className?: string;
}

export function Breadcrumb({ items, darkTheme = false, className = "" }: BreadcrumbProps) {
  const linkColor = darkTheme
    ? "text-[#E9F1E5]/80 hover:text-white"
    : "text-[#4A5D52] hover:text-[#174D32]";
  const activeColor = darkTheme ? "text-white font-semibold" : "text-[#174D32] font-semibold";
  const sepColor = darkTheme ? "text-white/50" : "text-[#4A5D52]/60";

  return (
    <nav aria-label="Breadcrumb" className={`text-sm font-medium ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={sepColor}>
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${linkColor}`}>
                  {item.label}
                </Link>
              ) : (
                <span className={activeColor}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
