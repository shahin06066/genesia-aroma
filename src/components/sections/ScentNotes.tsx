"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Waves, Volume2 } from "lucide-react";
import { SCENT_NOTES, type ScentNote } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function MistBars({ active, color, count = 22 }: { active: boolean; color: string; count?: number }) {
  return (
    <div className="flex h-8 items-end gap-[2px]" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const h = 12 + Math.abs(Math.sin(i * 0.9)) * 74;
        return (
          <motion.span
            key={i}
            className="w-[2px] rounded-full"
            style={{ background: color, opacity: active ? 0.85 : 0.22 }}
            animate={
              active
                ? { height: [`${h * 0.35}%`, `${h}%`, `${h * 0.5}%`], opacity: [0.5, 0.95, 0.55] }
                : { height: `${h * 0.4}%`, opacity: 0.22 }
            }
            transition={{
              duration: 1.1 + (i % 5) * 0.18,
              repeat: active ? Infinity : 0,
              ease: "easeInOut",
              delay: i * 0.035,
            }}
          />
        );
      })}
    </div>
  );
}

function NoteCard({
  note,
  index,
  active,
  onEnter,
  onLeave,
}: {
  note: ScentNote;
  index: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.article
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      tabIndex={0}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.75, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-[22px] border p-5 outline-none transition-all duration-500 sm:p-6",
        active
          ? "border-gold/35 bg-white/[0.055] shadow-[0_30px_70px_-40px_rgba(212,175,55,0.55)]"
          : "border-white/[0.075] bg-white/[0.018] hover:border-white/15",
      )}
    >
      {/* glowing swatch orb */}
      <div className="relative mb-5 flex items-center justify-between">
        <div className="relative">
          <motion.span
            className="block h-11 w-11 rounded-full"
            style={{
              background: `radial-gradient(circle at 32% 28%, ${note.glow}, ${note.swatch} 62%, #0b0b0d 100%)`,
            }}
            animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 2.4, repeat: active ? Infinity : 0, ease: "easeInOut" }}
          />
          <AnimatePresence>
            {active && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 rounded-full"
                style={{ boxShadow: `0 0 30px 6px ${note.glow}66` }}
              />
            )}
          </AnimatePresence>
        </div>
        <span className="font-display text-[11px] text-bone/25">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="font-display text-[19px] text-bone transition-colors group-hover:text-gold-soft">
        {note.label}
      </h3>
      <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.3em] text-gold/55">{note.family}</p>

      <p className="mt-3 min-h-[62px] text-[12px] leading-relaxed text-ash/70">{note.description}</p>

      <div className="mt-4">
        <MistBars active={active} color={note.glow} />
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-white/8 pt-3">
              <p className="mb-1.5 text-[8.5px] uppercase tracking-[0.3em] text-smoke">
                Found in
              </p>
              <ul className="space-y-1">
                {note.examples.map((e) => (
                  <li key={e} className="flex items-center gap-2 text-[11px] text-bone/75">
                    <span className="h-1 w-1 rounded-full" style={{ background: note.glow }} />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* corner glow on hover */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-700",
          active ? "opacity-60" : "opacity-0",
        )}
        style={{ background: note.glow }}
      />
    </motion.article>
  );
}

export function ScentNotes() {
  const [active, setActive] = useState<string>("oud");
  const activeNote = SCENT_NOTES.find((n) => n.id === active) ?? SCENT_NOTES[0];

  return (
    <section id="notes" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="absolute right-[6%] top-[28%] h-72 w-72 rounded-full bg-[#2a080c]/50 blur-[110px]" />
      </div>

      <div className="mx-auto max-w-[1340px] px-5">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Olfactory Pyramid"
            title="Five note families,"
            italic="one signature."
            blurb="Every Genesia formulation is built in three movements — an ignition, a heart, and a trail. Hover any family to hear its texture."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 lg:max-w-[300px]"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
              <Waves className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                {activeNote.family}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-[12px] text-bone/80">{activeNote.label}</span>
                <span className="text-[11px] text-smoke">· density {activeNote.intensity}</span>
              </div>
            </div>
            <Volume2 className="ml-auto h-3.5 w-3.5 shrink-0 text-gold/40" />
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {SCENT_NOTES.map((n, i) => (
            <NoteCard
              key={n.id}
              note={n}
              index={i}
              active={active === n.id}
              onEnter={() => setActive(n.id)}
              onLeave={() => setActive(n.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
