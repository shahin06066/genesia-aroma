"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  Moon,
  Sparkles,
  Sun,
  Flame,
  Heart,
  Leaf,
  Zap,
  Feather,
  Waves,
  Crown,
  RefreshCw,
  Check,
  ShoppingBag,
} from "lucide-react";
import {
  QUIZ_STEPS,
  matchPercentage,
  recommendProducts,
  type QuizAnswers,
} from "@/lib/data";
import { bdt, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BottleThumb } from "@/components/ui/BottleThumb";
import { SectionHeading } from "@/components/ui/Reveal";
import { useStore } from "@/components/providers/StoreProvider";

const GLYPHS: Record<string, React.ElementType> = {
  briefcase: Briefcase,
  moon: Moon,
  sparkles: Sparkles,
  sun: Sun,
  flame: Flame,
  heart: Heart,
  leaf: Leaf,
  zap: Zap,
  feather: Feather,
  waves: Waves,
  crown: Crown,
};

const STEP_KEYS = ["occasion", "mood", "intensity"] as const;

export function FragranceFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [done, setDone] = useState(false);
  const { add } = useStore();

  const current = QUIZ_STEPS[step];
  const key = STEP_KEYS[step];
  const progress = done ? 100 : (Object.keys(answers).length / 3) * 100;

  const pick = (id: string) => {
    const next = { ...answers, [key]: id };
    setAnswers(next);
    setTimeout(() => {
      if (step < QUIZ_STEPS.length - 1) setStep(step + 1);
      else setDone(true);
    }, 280);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  const results = done ? recommendProducts(answers, 2) : [];
  const hero = results[0];

  return (
    <section id="finder" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_10%,#160f13_0%,#0b0b0d_60%)]" />
        <div className="absolute left-[14%] top-[18%] h-80 w-80 rounded-full bg-[#c87d32]/10 blur-[130px]" />
        <div className="absolute right-[10%] bottom-[10%] h-72 w-72 rounded-full bg-[#11382d]/25 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-[1340px] px-5">
        <SectionHeading
          align="center"
          eyebrow="Fragrance Finder"
          title="Three questions."
          italic="Your signature."
          blurb="Occasion, mood, intensity. Our olfactory match engine reads the 12-fragrance house library and returns the bottle that fits your life."
          className="mx-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="glass-dark relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[28px] p-5 sm:p-8"
        >
          {/* progress rail */}
          <div className="mb-7 flex items-center gap-3">
            <div className="flex items-center gap-2">
              {QUIZ_STEPS.map((s, i) => {
                const isDone = done || i < step;
                const isCurrent = !done && i === step;
                return (
                  <div key={s.id} className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid h-7 w-7 place-items-center rounded-full border text-[10px] font-semibold transition-all duration-500",
                        isDone
                          ? "border-gold/60 bg-gold/15 text-gold"
                          : isCurrent
                            ? "border-gold/50 text-gold"
                            : "border-white/12 text-smoke",
                      )}
                    >
                      {isDone ? <Check className="h-3 w-3" /> : i + 1}
                    </span>
                    {i < QUIZ_STEPS.length - 1 && (
                      <span className="h-px w-5 bg-white/10 sm:w-10" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden h-1 w-28 overflow-hidden rounded-full bg-white/8 sm:block">
                <motion.div
                  className="h-full bg-gold-gradient"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-smoke">
                {done ? "Complete" : `${step + 1} / 3`}
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -28, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[10px] uppercase tracking-[0.42em] text-gold/70">
                  {current.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,3.4vw,2.3rem)] leading-tight text-bone">
                  {current.question}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-ash/65">{current.helper}</p>

                <div
                  className={cn(
                    "mt-6 grid gap-2.5",
                    current.id === "intensity" ? "sm:grid-cols-3" : "sm:grid-cols-2",
                  )}
                >
                  {current.options.map((o, i) => {
                    const Icon = GLYPHS[o.glyph] ?? Sparkles;
                    const selected = answers[key] === o.id;
                    return (
                      <motion.button
                        key={o.id}
                        onClick={() => pick(o.id)}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * i, duration: 0.5 }}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        className={cn(
                          "group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300",
                          selected
                            ? "border-gold/55 bg-gold/[0.09]"
                            : "border-white/[0.08] bg-white/[0.02] hover:border-gold/32 hover:bg-white/[0.045]",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors",
                            selected
                              ? "border-gold/40 bg-gold/15 text-gold"
                              : "border-white/10 bg-white/[0.03] text-gold/60 group-hover:text-gold",
                          )}
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13.5px] font-medium text-bone">
                            {o.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-relaxed text-ash/60">
                            {o.caption}
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {step > 0 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="mt-5 inline-flex items-center gap-1.5 text-[11.5px] text-ash/60 transition-colors hover:text-gold"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-6 sm:grid-cols-[190px_1fr] sm:items-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, rotateY: -18 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative mx-auto h-52 w-36 sm:h-60 sm:w-40"
                >
                  {hero && <BottleThumb product={hero} className="h-full w-full" />}
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-gold/25"
                    animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                  />
                </motion.div>

                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[9.5px] uppercase tracking-[0.3em] text-gold">
                    <Sparkles className="h-3 w-3" /> Your match · {hero && matchPercentage(answers, hero)}%
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight text-bone">
                    {hero?.name}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-gold/60">
                    {hero?.concentration} · {hero?.tagline}
                  </p>
                  <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-ash/75">
                    {hero?.story}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {hero?.accords.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] capitalize text-bone/70"
                      >
                        {a}
                      </span>
                    ))}
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-bone/70">
                      {hero?.longevity}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                      size="md"
                      onClick={() => hero && add(hero.id, 50)}
                      className="min-w-[150px]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Add 50ml · {hero && bdt(hero.prices[50])}
                    </Button>
                    <button
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 text-[11.5px] text-ash/60 transition-colors hover:text-gold"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Start over
                    </button>
                  </div>

                  {results[1] && (
                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-2.5">
                      <BottleThumb product={results[1]} className="h-12 w-9 shrink-0" glow={false} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] uppercase tracking-[0.28em] text-smoke">
                          Also consider
                        </p>
                        <p className="truncate text-[12.5px] text-bone/85">{results[1].name}</p>
                      </div>
                      <button
                        onClick={() => results[1] && add(results[1].id, 30)}
                        className="rounded-full border border-gold/35 px-3 py-1.5 text-[10.5px] text-gold transition-colors hover:bg-gold/10"
                      >
                        Add 30ml
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="mx-auto mt-5 max-w-md text-center text-[11px] leading-relaxed text-smoke">
          Not convinced?{" "}
          <a href="#collection" className="text-gold/80 underline-offset-4 hover:underline">
            Browse the full collection
          </a>{" "}
          or order{" "}
          <a href="#collection" className="text-gold/80 underline-offset-4 hover:underline">
            The Discovery Set
          </a>{" "}
          of five 10ml decants.
        </p>
      </div>
    </section>
  );
}
