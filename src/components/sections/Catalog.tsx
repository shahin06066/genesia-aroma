"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Star, ShoppingBag, Heart, ArrowUpRight } from "lucide-react";
import {
  CATEGORIES,
  SIZES,
  categoryProducts,
  type BottleSize,
  type CategoryId,
  type Product,
} from "@/lib/products";
import { bdt, cn } from "@/lib/utils";
import { BottleThumb } from "@/components/ui/BottleThumb";
import { SectionHeading } from "@/components/ui/Reveal";
import { useStore } from "@/components/providers/StoreProvider";

type Filter = CategoryId | "all" | "best";

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All Fragrances" },
  { id: "best", label: "Best Sellers" },
  ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.label })),
];

function TiltCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<BottleSize>(50);
  const [liked, setLiked] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const { add, setQuickView } = useStore();
  const [adding, setAdding] = useState(false);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * 11}deg) rotateX(${
      -py * 11
    }deg) translateY(-6px)`;
    el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  const handleAdd = () => {
    setAdding(true);
    add(product.id, size);
    setTimeout(() => setAdding(false), 700);
  };

  const price = product.prices[size];
  const compare = product.compareAt?.[size];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1200px]"
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.075] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-3 transition-[transform,border-color,box-shadow] duration-300 will-change-transform hover:border-gold/30 hover:shadow-[0_40px_90px_-50px_rgba(212,175,55,0.55)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* cursor-follow sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(340px circle at var(--mx,50%) var(--my,50%), rgba(212,175,55,0.13), transparent 62%)",
          }}
        />

        {/* badges */}
        <div className="absolute left-4 top-4 z-20 flex flex-col gap-1.5">
          <span className="rounded-full border border-gold/30 bg-obsidian/70 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-gold backdrop-blur-md">
            {product.concentration}
          </span>
          {product.bestSeller && (
            <span className="rounded-full border border-ember/30 bg-ember/15 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-[#f0b072] backdrop-blur-md">
              Best Seller
            </span>
          )}
          {product.newArrival && (
            <span className="rounded-full border border-emerald-400/25 bg-moss/40 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-emerald-200 backdrop-blur-md">
              New
            </span>
          )}
        </div>

        <div className="absolute right-4 top-4 z-20 flex flex-col gap-1.5">
          <button
            onClick={() => {
              setLiked((v) => !v);
              if (!liked) {
                setSavedFlash(true);
                setTimeout(() => setSavedFlash(false), 1800);
              }
            }}
            aria-label="Save fragrance"
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full border backdrop-blur-md transition-all",
              liked
                ? "border-gold/45 bg-gold/15 text-gold"
                : "border-white/12 bg-obsidian/50 text-ash/60 hover:text-bone",
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", liked && "fill-gold")} />
          </button>
          <AnimatePresence>
            {savedFlash && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-full border border-gold/30 bg-obsidian/85 px-2 py-0.5 text-[8px] uppercase tracking-[0.16em] text-gold/90 backdrop-blur-md"
              >
                Saved
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* bottle stage */}
        <button
          onClick={() => setQuickView(product.id)}
          className="relative mt-6 flex h-[210px] items-center justify-center overflow-hidden rounded-[16px] bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.055),transparent_66%)] sm:h-[232px]"
          aria-label={`Quick view ${product.name}`}
        >
          <div
            aria-hidden
            className="absolute bottom-6 left-1/2 h-3 w-24 -translate-x-1/2 rounded-full blur-md"
            style={{ background: `${product.palette.glow}55` }}
          />
          <motion.div
            className="relative h-[84%] w-auto"
            whileHover={{ scale: 1.07, rotate: -2.5, y: -4 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transform: "translateZ(40px)" }}
          >
            <BottleThumb product={product} className="h-full w-full" />
          </motion.div>

          <span className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-obsidian/75 py-2 text-[10.5px] text-bone/85 opacity-0 backdrop-blur-md transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
            <Eye className="h-3.5 w-3.5 text-gold/80" /> Quick View
          </span>
        </button>

        {/* meta */}
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[8.5px] uppercase tracking-[0.3em] text-gold/55">
                {product.house}
              </p>
              <h3 className="mt-1 truncate font-display text-[17px] leading-snug text-bone transition-colors group-hover:text-gold-soft">
                {product.name}
              </h3>
            </div>
            <span className="mt-1 flex shrink-0 items-center gap-1 text-[10.5px] text-ash/70">
              <Star className="h-3 w-3 fill-gold text-gold" />
              {product.rating}
            </span>
          </div>

          <p className="mt-1.5 line-clamp-1 text-[11px] text-ash/55">{product.tagline}</p>

          {/* size selector */}
          <div className="mt-3.5 flex gap-1.5">
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={cn(
                  "flex-1 rounded-lg border py-1.5 text-[10.5px] font-medium transition-all duration-300",
                  size === s
                    ? "border-gold/55 bg-gold/12 text-gold"
                    : "border-white/8 text-ash/55 hover:border-white/20 hover:text-bone/80",
                )}
              >
                {s}ml
              </button>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <div>
              <p className="font-sans text-[15px] font-semibold tracking-tight text-bone">
                {bdt(price)}
              </p>
              {compare && (
                <p className="text-[10.5px] text-smoke line-through">{bdt(compare)}</p>
              )}
            </div>
            <button
              onClick={handleAdd}
              className={cn(
                "group/btn relative flex h-9 items-center gap-1.5 overflow-hidden rounded-full px-3.5 text-[11px] font-medium transition-all duration-400",
                adding
                  ? "bg-moss text-emerald-100"
                  : "bg-gold-gradient text-[#1a1206] hover:brightness-110",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {adding ? (
                  <motion.span
                    key="ok"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-1.5"
                  >
                    Added ✓
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-1.5"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[22px] border border-white/[0.06] bg-white/[0.02] p-3">
      <div className="mt-6 h-[210px] rounded-[16px] bg-white/[0.035] sm:h-[232px]" />
      <div className="px-2 pb-2 pt-4">
        <div className="h-2 w-16 rounded bg-white/[0.06]" />
        <div className="mt-2 h-3.5 w-40 rounded bg-white/[0.07]" />
        <div className="mt-2 h-2 w-28 rounded bg-white/[0.05]" />
        <div className="mt-4 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-6 flex-1 rounded-lg bg-white/[0.05]" />
          ))}
        </div>
        <div className="mt-4 h-6 w-24 rounded bg-white/[0.06]" />
      </div>
    </div>
  );
}

export function Catalog() {
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(false);

  const list = useMemo(() => categoryProducts(filter), [filter]);

  const changeFilter = (id: Filter) => {
    if (id === filter) return;
    setLoading(true);
    setFilter(id);
    setTimeout(() => setLoading(false), 320);
  };

  return (
    <section id="collection" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute left-[-6%] top-[18%] h-96 w-96 rounded-full bg-[#2a080c]/45 blur-[130px]" />
        <div className="absolute right-[-4%] bottom-[8%] h-80 w-80 rounded-full bg-[#c87d32]/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-[1340px] px-5">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Collection"
            title="Twelve compositions,"
            italic="one house."
            blurb="Each bottle is a full extrait or EDP concentration — never diluted. Filter by the life you intend to wear it in."
          />
          <div className="flex items-center gap-3 text-[11px] text-smoke">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            {list.length} fragrance{list.length === 1 ? "" : "s"} in stock
          </div>
        </div>

        {/* filters */}
        <div className="no-scrollbar mask-fade-x -mx-5 mt-9 flex gap-2 overflow-x-auto px-5 pb-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => changeFilter(f.id)}
              className={cn(
                "relative shrink-0 rounded-full border px-4 py-2 text-[11.5px] font-medium transition-all duration-400",
                filter === f.id
                  ? "border-gold/55 bg-gold/12 text-gold"
                  : "border-white/10 text-ash/70 hover:border-white/25 hover:text-bone",
              )}
            >
              {filter === f.id && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gold/8"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {f.label}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : (
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <TiltCard key={p.id} product={p} index={i} />
                ))}
              </AnimatePresence>
            )}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="text-[11.5px] text-smoke">
            Every order includes a complimentary 2ml sample of the house best seller.
          </p>
          <a
            href="#finder"
            className="group inline-flex items-center gap-2 text-[12px] font-medium text-gold/85 transition-colors hover:text-gold"
          >
            Not sure where to start? Take the 3-step finder
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
