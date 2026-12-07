import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

/**
 * Vector flacon rendering that tints itself from the product palette.
 * Used across cards, cart lines, quiz results and quick-view.
 */
export function BottleThumb({
  product,
  className,
  glow = true,
}: {
  product: Product;
  className?: string;
  glow?: boolean;
}) {
  const { palette } = product;
  const id = `bt-${product.id}`;
  const capStops: Record<Product["palette"]["cap"], [string, string, string]> = {
    gold: ["#f7ecc6", "#d4af37", "#8c6c1c"],
    champagne: ["#fdf6e3", "#e8d3a0", "#a8905f"],
    bronze: ["#e3b483", "#a8703c", "#5c3a1a"],
    obsidian: ["#4a4a55", "#1a1a1f", "#050506"],
  };
  const [c1, c2, c3] = capStops[palette.cap];

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      {glow && (
        <div
          aria-hidden
          className="absolute inset-0 scale-[0.78] rounded-full blur-2xl opacity-70"
          style={{ background: `radial-gradient(circle, ${palette.glow}66, transparent 70%)` }}
        />
      )}
      <svg
        viewBox="0 0 160 260"
        className="relative h-full w-full overflow-visible"
        style={{ filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.55))" }}
        aria-hidden
      >
        <defs>
          <linearGradient id={`${id}-liquid`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor={palette.liquid} />
            <stop offset="100%" stopColor={palette.liquidDark} />
          </linearGradient>
          <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="42%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0.7">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.30" />
            <stop offset="46%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" stopOpacity="0.35" />
            <stop offset="26%" stopColor="#000" stopOpacity="0" />
            <stop offset="76%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        {/* plinth shadow */}
        <ellipse cx="80" cy="243" rx="42" ry="6" fill="#000" opacity="0.5" />

        {/* body */}
        <rect x="34" y="60" width="92" height="172" rx="16" fill={`url(#${id}-liquid)`} opacity="0.94" />
        <rect x="42" y="118" width="76" height="106" rx="11" fill={`url(#${id}-liquid)`} />
        <rect
          x="31"
          y="56"
          width="98"
          height="180"
          rx="18"
          fill={`url(#${id}-glass)`}
          stroke="rgba(255,255,255,0.26)"
          strokeWidth="1.2"
        />
        <rect x="31" y="56" width="98" height="180" rx="18" fill={`url(#${id}-shade)`} />

        {/* base band */}
        <rect x="31" y="222" width="98" height="12" rx="3" fill={`url(#${id}-cap)`} />

        {/* neck + shoulders */}
        <rect x="57" y="34" width="46" height="26" rx="3" fill={`url(#${id}-glass)`} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <rect x="66" y="8" width="28" height="28" rx="4" fill={`url(#${id}-cap)`} />
        <rect x="72" y="12" width="5" height="19" fill="#fff9e0" opacity="0.5" />

        {/* label */}
        <rect x="50" y="132" width="60" height="58" rx="2" fill="#0d0b0c" stroke="#d4af37" strokeOpacity="0.65" strokeWidth="1" />
        <text x="80" y="150" textAnchor="middle" fill="#d4af37" fontSize="6.5" fontFamily="Georgia, serif" letterSpacing="1.4">
          GENESIA
        </text>
        <line x1="60" y1="156" x2="100" y2="156" stroke="#d4af37" strokeOpacity="0.5" strokeWidth="0.6" />
        <text x="80" y="169" textAnchor="middle" fill="#f4efe6" fontSize="8.5" fontFamily="Georgia, serif">
          {product.name.split(" ")[0].slice(0, 9)}
        </text>
        <text x="80" y="181" textAnchor="middle" fill="#a9a29a" fontSize="4.4" fontFamily="Helvetica, Arial" letterSpacing="0.8">
          {product.concentration.toUpperCase()}
        </text>

        {/* highlight */}
        <rect x="41" y="68" width="7" height="140" rx="3.5" fill="#fff" opacity="0.16" />
        <rect x="104" y="86" width="3" height="98" rx="1.5" fill="#fff" opacity="0.09" />
      </svg>
    </div>
  );
}
