"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { products, startingPrice, type Product } from "@/lib/products";
import { bdt } from "@/lib/utils";
import { BottleThumb } from "@/components/ui/BottleThumb";

const SUGGESTIONS = ["Oud", "Rose", "Vanilla", "Fresh", "Wedding", "Extrait"];

export function SearchModal() {
  const { searchOpen, setSearchOpen, setQuickView } = useStore();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
    setQ("");
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo<Product[]>(() => {
    if (!q.trim()) return products.filter((p) => p.bestSeller).slice(0, 4);
    const t = q.toLowerCase();
    return products
      .filter((p) => {
        const hay = [
          p.name,
          p.house,
          p.tagline,
          p.concentration,
          p.mood,
          ...p.accords,
          ...p.notes.top,
          ...p.notes.heart,
          ...p.notes.base,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(t);
      })
      .slice(0, 6);
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-obsidian/85 backdrop-blur-md"
            onClick={() => setSearchOpen(false)}
          />
          <motion.div
            initial={{ y: -24, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-dark relative w-full max-w-2xl overflow-hidden rounded-3xl shadow-[0_50px_120px_-40px_rgba(0,0,0,1)]"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
              <Search className="h-[18px] w-[18px] text-gold/70" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, note, or mood…"
                className="w-full bg-transparent text-[15px] text-bone placeholder:text-smoke focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="grid h-8 w-8 place-items-center rounded-full text-ash transition-colors hover:bg-white/5 hover:text-bone"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 px-5 py-3.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-ash transition-all hover:border-gold/40 hover:text-gold"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="max-h-[46vh] overflow-y-auto px-2.5 pb-3">
              <p className="flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.32em] text-smoke">
                {q ? (
                  <>
                    {results.length} result{results.length === 1 ? "" : "s"}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3 text-gold/60" /> Best sellers
                  </>
                )}
              </p>
              {results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSearchOpen(false);
                    setQuickView(p.id);
                  }}
                  className="group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-white/[0.045]"
                >
                  <BottleThumb product={p} className="h-14 w-11" />
                  <span className="flex-1">
                    <span className="block text-[14px] text-bone group-hover:text-gold-soft">
                      {p.name}
                    </span>
                    <span className="block text-[11.5px] text-smoke">
                      {p.concentration} · {p.mood}
                    </span>
                  </span>
                  <span className="text-[12px] font-medium text-gold/80">
                    {bdt(startingPrice(p))}
                  </span>
                  <ArrowRight className="h-4 w-4 -translate-x-1 text-gold/0 transition-all group-hover:translate-x-0 group-hover:text-gold/70" />
                </button>
              ))}
              {results.length === 0 && (
                <div className="px-4 py-10 text-center">
                  <p className="text-[13.5px] text-ash">No fragrance matches “{q}”.</p>
                  <p className="mt-1 text-[12px] text-smoke">
                    Try “oud”, “rose” or “wedding”.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
