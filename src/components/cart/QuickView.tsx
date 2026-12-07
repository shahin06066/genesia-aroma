"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, ShoppingBag, Truck, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductById, SIZES, type BottleSize } from "@/lib/products";
import { bdt, cn } from "@/lib/utils";
import { BottleThumb } from "@/components/ui/BottleThumb";
import { Button } from "@/components/ui/Button";

export function QuickView() {
  const { quickView, setQuickView, add } = useStore();
  const product = quickView ? getProductById(quickView) : null;
  const [size, setSize] = useState<BottleSize>(50);
  const [tab, setTab] = useState<"notes" | "story">("notes");

  useEffect(() => {
    if (quickView) {
      setSize(50);
      setTab("notes");
    }
  }, [quickView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuickView(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[92] flex items-end justify-center p-0 sm:items-center sm:p-5"
        >
          <div
            className="absolute inset-0 bg-obsidian/88 backdrop-blur-md"
            onClick={() => setQuickView(null)}
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-dark relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[26px] sm:rounded-[26px]"
          >
            <button
              onClick={() => setQuickView(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-obsidian/60 text-ash backdrop-blur-md transition-colors hover:text-bone"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-[0.85fr_1fr]">
              {/* visual */}
              <div className="relative flex items-center justify-center overflow-hidden rounded-t-[26px] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_68%)] p-8 sm:rounded-l-[26px] sm:rounded-tr-none">
                <div
                  aria-hidden
                  className="absolute h-56 w-56 rounded-full blur-[70px]"
                  style={{ background: `${product.palette.glow}55` }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotateY: -18 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-[260px] w-[170px] sm:h-[330px] sm:w-[210px]"
                >
                  <BottleThumb product={product} className="h-full w-full" />
                </motion.div>
                <div className="absolute bottom-4 left-4 flex flex-col gap-1.5">
                  {[Truck, ShieldCheck, Sparkles].map((Icon, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-1.5 rounded-full border border-white/8 bg-obsidian/55 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-ash/70 backdrop-blur-md"
                    >
                      <Icon className="h-2.5 w-2.5 text-gold/70" />
                      {["COD Available", "100% Authentic", "Free Sample"][i]}
                    </span>
                  ))}
                </div>
              </div>

              {/* details */}
              <div className="p-5 sm:p-7">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-gold">
                    {product.concentration}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.28em] text-smoke">
                    {product.house}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-[clamp(1.5rem,3.6vw,2.1rem)] leading-tight text-bone">
                  {product.name}
                </h2>
                <p className="mt-1 text-[12px] text-ash/70">{product.tagline}</p>

                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-3 w-3",
                          i < Math.round(product.rating)
                            ? "fill-gold text-gold"
                            : "text-white/15",
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-ash/60">
                    {product.rating} · {product.reviewCount} verified reviews
                  </span>
                </div>

                <div className="mt-5 flex gap-4 border-b border-white/8">
                  {(["notes", "story"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={cn(
                        "relative pb-2.5 text-[11.5px] font-medium capitalize transition-colors",
                        tab === t ? "text-gold" : "text-ash/55 hover:text-bone/80",
                      )}
                    >
                      {t === "notes" ? "Fragrance Pyramid" : "The Story"}
                      {tab === t && (
                        <motion.span
                          layoutId="qv-tab"
                          className="absolute inset-x-0 -bottom-px h-px bg-gold"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-4 min-h-[124px]">
                  <AnimatePresence mode="wait">
                    {tab === "notes" ? (
                      <motion.div
                        key="notes"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="space-y-2.5"
                      >
                        {(
                          [
                            ["Top", product.notes.top],
                            ["Heart", product.notes.heart],
                            ["Base", product.notes.base],
                          ] as const
                        ).map(([label, notes]) => (
                          <div key={label} className="flex gap-3">
                            <span className="w-11 shrink-0 pt-0.5 text-[9px] uppercase tracking-[0.26em] text-gold/60">
                              {label}
                            </span>
                            <p className="text-[12px] leading-relaxed text-bone/80">
                              {notes.join(" · ")}
                            </p>
                          </div>
                        ))}
                        <div className="flex gap-4 pt-1 text-[10.5px] text-ash/55">
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 text-gold/60" /> {product.longevity}
                          </span>
                          <span>Trail: {product.sillage}</span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="story"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="text-[12.5px] leading-[1.75] text-ash/80"
                      >
                        {product.story}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={cn(
                        "flex-1 rounded-xl border py-2 text-[11px] font-medium transition-all",
                        size === s
                          ? "border-gold/55 bg-gold/12 text-gold"
                          : "border-white/8 text-ash/60 hover:border-white/20 hover:text-bone",
                      )}
                    >
                      <span className="block">{s}ml</span>
                      <span className="block text-[9.5px] opacity-70">{bdt(product.prices[s])}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-smoke">Total</p>
                    <p className="font-sans text-[20px] font-semibold text-bone">
                      {bdt(product.prices[size])}
                    </p>
                  </div>
                  <Button
                    size="lg"
                    onClick={() => {
                      add(product.id, size);
                      setQuickView(null);
                    }}
                    className="flex-1"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Bag
                  </Button>
                </div>
                <p className="mt-2.5 text-center text-[10px] text-smoke">
                  Cash on delivery nationwide · Free delivery over ৳3,000
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
