"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CATEGORIES, categoryProducts } from "@/lib/products";
import { BottleThumb } from "@/components/ui/BottleThumb";
import { SectionHeading } from "@/components/ui/Reveal";

const TINTS: Record<string, { from: string; to: string; accent: string }> = {
  mens: { from: "#1b1417", to: "#0b0b0d", accent: "#c87d32" },
  womens: { from: "#2a080c", to: "#0e0a0c", accent: "#d4af37" },
  oud: { from: "#1a0f0a", to: "#0b0b0d", accent: "#b5471a" },
  decants: { from: "#0d1a15", to: "#0b0b0d", accent: "#3f8f6d" },
};

export function Collections() {
  return (
    <section id="collections" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1340px] px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Curated Houses"
            title="Four collections,"
            italic="one philosophy."
            blurb="We build in families rather than seasons — so every bottle you own from Genesia shares a vocabulary."
          />
          <Link
            href="#collection"
            className="group inline-flex shrink-0 items-center gap-2 text-[12px] font-medium text-gold/85 transition-colors hover:text-gold"
          >
            View all 12 fragrances
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => {
            const items = categoryProducts(c.id);
            const tint = TINTS[c.id];
            const hero = items[0];
            return (
              <motion.a
                key={c.id}
                href="#collection"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.75, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className="group relative flex h-[360px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.075] p-5 transition-colors hover:border-gold/28"
                style={{ background: `linear-gradient(165deg, ${tint.from}, ${tint.to})` }}
              >
                <div
                  aria-hidden
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
                  style={{ background: tint.accent }}
                />

                <div className="relative z-10">
                  <span className="text-[8.5px] uppercase tracking-[0.32em] text-gold/55">
                    {String(i + 1).padStart(2, "0")} · {items.length} scents
                  </span>
                  <h3 className="mt-2 font-display text-[20px] leading-tight text-bone">
                    {c.label}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ash/60">{c.blurb}</p>
                </div>

                {hero && (
                  <div className="relative z-0 mx-auto h-[150px] w-[100px] transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-105">
                    <BottleThumb product={hero} className="h-full w-full" />
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[10.5px] text-bone/75 transition-colors group-hover:text-gold">
                    Explore
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-gold/30 transition-colors group-hover:text-gold/70" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
