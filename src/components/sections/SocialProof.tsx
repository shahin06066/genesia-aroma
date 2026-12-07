"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck, Quote, Users, Package, Sparkles } from "lucide-react";
import { REVIEWS, ratingBreakdown, BRAND } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const STATS = [
  { icon: Users, value: BRAND.community, label: "Community followers" },
  { icon: Star, value: BRAND.recommended, label: "Recommend rate" },
  { icon: Package, value: "9.4K+", label: "Orders delivered" },
  { icon: Sparkles, value: "12", label: "House compositions" },
];

export function SocialProof() {
  return (
    <section id="reviews" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,#150e11_0%,#0b0b0d_62%)]" />
        <div className="absolute left-[6%] bottom-[14%] h-80 w-80 rounded-full bg-[#2a080c]/50 blur-[130px]" />
        <div className="absolute right-[8%] top-[16%] h-72 w-72 rounded-full bg-[#11382d]/22 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-[1340px] px-5">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* score block */}
          <div>
            <SectionHeading
              eyebrow="Community Verified"
              title="A hundred percent."
              italic="No asterisk."
              blurb="Every review below comes from an order delivered through our own COD network. We publish the rating as our buyers gave it."
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="glass mt-8 rounded-3xl p-5 sm:p-6"
            >
              <div className="flex items-end gap-4">
                <div>
                  <p className="font-display text-[52px] leading-none text-gold-gradient">
                    {BRAND.recommended}
                  </p>
                  <p className="mt-1 text-[9.5px] uppercase tracking-[0.32em] text-ash/60">
                    Recommended
                  </p>
                </div>
                <div className="mb-1 flex flex-col gap-1">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-[11px] text-ash/65">
                    Based on {BRAND.community} community members
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                {ratingBreakdown.map((r) => (
                  <div key={r.stars} className="flex items-center gap-2.5">
                    <span className="w-3 text-[10px] text-ash/55">{r.stars}</span>
                    <Star className="h-2.5 w-2.5 fill-gold/70 text-gold/70" />
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        className="h-full rounded-full bg-gold-gradient"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + r.stars * 0.06 }}
                      />
                    </div>
                    <span className="w-8 text-right text-[10px] text-smoke">{r.pct}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.08 * i }}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                  >
                    <Icon className="h-3.5 w-3.5 text-gold/70" />
                    <p className="mt-2 font-display text-[19px] leading-none text-bone">{s.value}</p>
                    <p className="mt-1 text-[9.5px] uppercase tracking-[0.18em] text-smoke">
                      {s.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* testimonial rail */}
          <div className="relative">
            <div className="no-scrollbar mask-fade-b grid max-h-[620px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <motion.article
                  key={r.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-6%" }}
                  transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className={cn(
                    "group relative flex flex-col rounded-2xl border border-white/[0.075] bg-gradient-to-b from-white/[0.04] to-white/[0.012] p-4 transition-colors hover:border-gold/28",
                    i % 3 === 0 && "sm:mt-0",
                  )}
                >
                  <Quote className="absolute right-3.5 top-3.5 h-5 w-5 text-gold/12 transition-colors group-hover:text-gold/25" />
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 bg-gradient-to-br from-velvet to-obsidian text-[10px] font-semibold text-gold/85">
                      {r.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-[12.5px] font-medium text-bone">
                        {r.name}
                        {r.verified && (
                          <BadgeCheck className="h-3 w-3 shrink-0 text-emerald-400/85" />
                        )}
                      </p>
                      <p className="truncate text-[9.5px] text-smoke">{r.location}</p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={cn(
                          "h-2.5 w-2.5",
                          s < r.rating ? "fill-gold text-gold" : "text-white/12",
                        )}
                      />
                    ))}
                    <span className="ml-1 text-[9px] text-smoke">{r.date}</span>
                  </div>

                  <p className="mt-2.5 flex-1 text-[11.5px] leading-[1.72] text-ash/72">
                    {r.body}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                    <span className="text-[9.5px] text-gold/65">{r.product}</span>
                    <span className="rounded-full border border-emerald-400/15 bg-moss/25 px-2 py-0.5 text-[8px] uppercase tracking-[0.16em] text-emerald-300/75">
                      {r.tier}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
