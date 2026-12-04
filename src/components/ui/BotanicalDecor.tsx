"use client";

import { motion } from "motion/react";

/**
 * Subtle Ayurvedic lotus-mandala watermark for section backgrounds.
 */
export function MandalaWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="105" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="62" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={i}
          d="M200 28 C218 78 218 118 200 155 C182 118 182 78 200 28 Z"
          stroke="currentColor"
          strokeWidth="1"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={`inner-${i}`}
          d="M200 138 C210 158 210 176 200 192 C190 176 190 158 200 138 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          transform={`rotate(${i * 45} 200 200)`}
        />
      ))}
    </svg>
  );
}

/**
 * Delicate leafy botanical branch motif for section corners.
 */
export function CornerBotanical({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 162 C52 118 96 76 158 28"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M52 122 C36 104 36 82 54 68 C70 84 68 106 52 122 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M78 96 C98 112 120 110 134 92 C116 78 94 80 78 96 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M104 70 C90 52 92 32 108 20 C122 36 120 56 104 70 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M130 48 C148 58 164 54 172 38 C156 30 140 34 130 48 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.06"
      />
    </svg>
  );
}

/**
 * Rotating Vata • Pitta • Kapha Dosha seal inspired by classical Ayurveda.
 */
export function DoshaSeal({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border-2 border-[#B89242]/50 bg-[#174D32] text-[#F8F5E9] shadow-lg ${className}`}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="doshaCirclePath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#F8F5E9"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="3.4"
          className="uppercase"
        >
          <textPath href="#doshaCirclePath" startOffset="0%">
            VATA • PITTA • KAPHA •
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full border border-[#B89242]/60 bg-[#F8F5E9] text-[#174D32]">
        <span className="font-display text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
          Dosha
        </span>
        <span className="text-[9px] font-medium text-[#397A50] tracking-wider uppercase">
          Balance
        </span>
      </div>
    </div>
  );
}

/**
 * Ornamental Ayurvedic lotus divider.
 */
export function AyurvedicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-[#B89242]/50" />
      <svg viewBox="0 0 32 24" className="h-5 w-7 text-[#B89242]" fill="none">
        <path
          d="M16 3 C19 8 19 14 16 19 C13 14 13 8 16 3 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.15"
        />
        <path
          d="M16 19 C10 17 6 12 7 7 C11 9 14 13 16 19 Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M16 19 C22 17 26 12 25 7 C21 9 18 13 16 19 Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
      <span className="h-px w-12 bg-[#B89242]/50" />
    </div>
  );
}
