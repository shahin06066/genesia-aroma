import { cn } from "@/lib/utils";

export function Emblem({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="embGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7ecc6" />
          <stop offset="40%" stopColor="#d4af37" />
          <stop offset="74%" stopColor="#8c6c1c" />
          <stop offset="100%" stopColor="#f0dda2" />
        </linearGradient>
        <linearGradient id="embVelvet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d0d13" />
          <stop offset="100%" stopColor="#150407" />
        </linearGradient>
      </defs>
      <path
        d="M32 2.6 57.4 17v30L32 61.4 6.6 47V17Z"
        fill="url(#embVelvet)"
        stroke="url(#embGold)"
        strokeWidth="1.25"
      />
      <path
        d="M32 8.6 51.8 20v24L32 55.4 12.2 44V20Z"
        fill="none"
        stroke="url(#embGold)"
        strokeWidth="0.55"
        opacity="0.55"
      />
      <path
        d="M30.4 17.4h6.2c4.1 0 6.7 2.2 6.7 5.6 0 2.2-1.1 3.8-2.9 4.7 2.3.8 3.6 2.5 3.6 5 0 3.8-2.9 6.3-7.4 6.3h-6.2Zm5.7 8.5c1.9 0 2.9-.9 2.9-2.4 0-1.5-1-2.3-2.9-2.3h-1.9v4.7Zm.4 9.3c2 0 3.1-1 3.1-2.7 0-1.7-1.1-2.6-3.1-2.6h-2.3v5.3Z"
        fill="url(#embGold)"
      />
      <path
        d="M25.5 42.8c2.1-3.6 4.4-5.4 6.5-5.4s4.4 1.8 6.5 5.4"
        fill="none"
        stroke="url(#embGold)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="32" cy="46.6" r="1.35" fill="url(#embGold)" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("group flex items-center gap-3", className)}>
      <span className="relative">
        <Emblem size={compact ? 32 : 40} className="transition-transform duration-700 group-hover:rotate-[8deg]" />
        <span className="pointer-events-none absolute inset-0 rounded-full bg-gold/20 blur-xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] tracking-[0.2em] text-bone sm:text-[19px]">
          GENESIA
        </span>
        <span className="mt-1 text-[8.5px] font-medium tracking-[0.52em] text-gold/75 sm:text-[9.5px]">
          A R O M A
        </span>
      </span>
    </span>
  );
}
