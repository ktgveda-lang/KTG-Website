"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<HTMLMotionProps<"button">, "children"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[#174D32] text-white hover:bg-[#113B26] border border-transparent shadow-sm",
  secondary:
    "bg-[#397A50] text-white hover:bg-[#2F6642] border border-transparent shadow-sm",
  outline:
    "bg-white/80 text-[#174D32] border border-[#174D32]/30 hover:border-[#174D32] hover:bg-[#E9F1E5]/60",
  ghost:
    "bg-transparent text-[#174D32] hover:bg-[#E9F1E5]/70 border border-transparent",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2 text-xs min-h-11 sm:min-h-10",
  md: "px-6 py-2.5 text-sm min-h-11",
  lg: "px-7 py-3.5 text-sm sm:text-base min-h-12",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397A50]",
    "disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <motion.span
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="inline-flex"
      >
        <Link href={href} className={classes} {...rest}>
          {children}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      type="button"
      className={classes}
      {...(props as Omit<HTMLMotionProps<"button">, "children">)}
    >
      {children}
    </motion.button>
  );
}
