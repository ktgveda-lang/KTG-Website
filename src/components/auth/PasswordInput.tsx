"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
  rightSlot?: ReactNode;
  showStrength?: boolean;
}

function getPasswordStrength(pw: string) {
  const checks = [
    { label: "8+ chars", pass: pw.length >= 8 },
    { label: "Uppercase", pass: /[A-Z]/.test(pw) },
    { label: "Lowercase", pass: /[a-z]/.test(pw) },
    { label: "Number", pass: /\d/.test(pw) },
    { label: "Symbol", pass: /[\W_]/.test(pw) },
  ];
  const score = checks.filter((c) => c.pass).length;
  const level =
    score <= 1
      ? { text: "Weak", bars: 1, color: "bg-red-500", textColor: "text-red-600" }
      : score <= 3
        ? { text: "Fair", bars: 2, color: "bg-slate-500", textColor: "text-slate-600" }
        : score === 4
          ? { text: "Good", bars: 3, color: "bg-[#397A50]", textColor: "text-[#397A50]" }
          : { text: "Strong", bars: 4, color: "bg-[#174D32]", textColor: "text-[#174D32]" };

  return { checks, score, level };
}

export function PasswordInput({
  label,
  id,
  error,
  rightSlot,
  showStrength = false,
  className = "",
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const inputId = id || props.name;
  const currentValue = typeof props.value === "string" ? props.value : "";
  const strength = showStrength ? getPasswordStrength(currentValue) : null;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-sm font-medium text-[#15241C]">
          {label}
        </label>
        {rightSlot}
      </div>
      <div className="relative mt-1.5">
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-xl border bg-[#F8F5E9]/55 px-4 py-2.5 pr-11 text-base sm:text-sm text-[#15241C] placeholder:text-xs sm:placeholder:text-sm placeholder:text-[#4A5D52]/65 outline-none transition focus:bg-white focus:border-[#397A50] min-h-11 ${
            error ? "border-red-400" : "border-[#DCE5D8]"
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[#4A5D52] hover:text-[#174D32] cursor-pointer"
        >
          {visible ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
              <path d="M3 3l18 18" strokeLinecap="round" />
              <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" strokeLinecap="round" />
              <path
                d="M9.9 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.3M6.6 6.6A17.7 17.7 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4.6-1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>

      {showStrength && strength && currentValue.length > 0 && (
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="grid flex-1 grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`h-1.5 rounded-full transition-colors ${
                    bar <= strength.level.bars ? strength.level.color : "bg-[#DCE5D8]"
                  }`}
                />
              ))}
            </div>
            <span className={`text-[11px] font-semibold ${strength.level.textColor}`}>
              {strength.level.text}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
            {strength.checks.map((item) => (
              <span
                key={item.label}
                className={item.pass ? "text-[#174D32] font-medium" : "text-[#4A5D52]/75"}
              >
                {item.pass ? "✓" : "•"} {item.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
