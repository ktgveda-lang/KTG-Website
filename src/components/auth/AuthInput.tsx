import type { InputHTMLAttributes, ReactNode } from "react";

export interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  rightSlot?: ReactNode;
}

export function AuthInput({
  label,
  id,
  error,
  rightSlot,
  className = "",
  ...props
}: AuthInputProps) {
  const inputId = id || props.name;
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-sm font-medium text-[#15241C]">
          {label}
        </label>
        {rightSlot}
      </div>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        className={`mt-1.5 w-full rounded-xl border bg-[#F8F5E9]/55 px-4 py-2.5 text-base sm:text-sm text-[#15241C] placeholder:text-xs sm:placeholder:text-sm placeholder:text-[#4A5D52]/65 outline-none transition focus:bg-white focus:border-[#397A50] min-h-11 ${
          error ? "border-red-400" : "border-[#DCE5D8]"
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
