import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
  badgeCount?: number;
  variant?: "light" | "dark";
}

export function IconButton({
  label,
  children,
  badgeCount,
  variant = "light",
  className = "",
  ...props
}: IconButtonProps) {
  const tone =
    variant === "dark"
      ? "text-white/90 hover:text-white hover:bg-white/10"
      : "text-[#174D32] hover:bg-[#E9F1E5]";

  return (
    <button
      type="button"
      aria-label={label}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397A50] cursor-pointer ${tone} ${className}`}
      {...props}
    >
      {children}
      {typeof badgeCount === "number" && badgeCount > 0 && (
        <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#174D32] px-1 text-[10px] font-bold text-white">
          {badgeCount}
        </span>
      )}
    </button>
  );
}
