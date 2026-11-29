import type { ButtonHTMLAttributes, ReactNode } from "react";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
  children: ReactNode;
}

export function AuthButton({
  loading = false,
  loadingText = "Please wait...",
  disabled,
  children,
  className = "",
  ...props
}: AuthButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className={`w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#174D32] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#113B26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397A50] disabled:opacity-60 disabled:pointer-events-none min-h-11 cursor-pointer ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
        />
      )}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
}
