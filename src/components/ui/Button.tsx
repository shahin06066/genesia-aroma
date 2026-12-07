"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "gold" | "glass" | "ghost" | "whatsapp" | "dark";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[0.015em] transition-all duration-500 disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  gold: "bg-gold-gradient text-[#1a1206] shadow-[0_16px_40px_-16px_rgba(212,175,55,0.65)] hover:shadow-[0_22px_54px_-16px_rgba(212,175,55,0.85)] hover:brightness-[1.06]",
  glass:
    "border border-white/15 bg-white/[0.045] text-bone backdrop-blur-xl hover:border-gold/45 hover:bg-white/[0.075]",
  ghost: "text-bone/75 hover:text-gold",
  whatsapp:
    "bg-[#0f3a2e] text-emerald-50 border border-emerald-400/25 hover:bg-[#14493a] hover:border-emerald-400/45",
  dark: "bg-obsidian text-bone border border-white/10 hover:border-gold/35 hover:bg-espresso",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[11.5px]",
  md: "h-11 px-6 text-[12.5px]",
  lg: "h-[52px] px-8 text-[13.5px]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  sheen?: boolean;
}

export const Button = forwardRef<
  HTMLButtonElement,
  CommonProps & ButtonHTMLAttributes<HTMLButtonElement>
>(function Button(
  { variant = "gold", size = "md", className, children, sheen = true, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {sheen && variant === "gold" && <Sheen />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
});

export function ButtonLink({
  href,
  external,
  variant = "gold",
  size = "md",
  className,
  children,
  sheen = true,
  onClick,
}: CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      {sheen && variant === "gold" && <Sheen />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {inner}
    </Link>
  );
}

function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
    />
  );
}
