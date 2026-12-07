"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Star, Sparkles, MessageCircle, BadgeCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/lib/products";
import { BRAND, waLink } from "@/lib/data";
import { isLowPowerDevice, isSoftwareGL, isCompactViewport } from "@/lib/utils";
import { useSmoothPointer } from "@/hooks/useSmoothPointer";
import { StaticBottleFallback } from "@/components/three/HeroScene";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => <StaticBottleFallback className="h-full w-full" />,
  },
);

const heroProduct = products[0];

const NOTES = [
  {
    id: "top",
    label: "Top",
    title: "Saffron · Pepper",
    body: "A bright, spiced ignition that lasts the first twenty minutes.",
    pos: "left-[2%] top-[18%]",
    size: "w-[210px]",
  },
  {
    id: "heart",
    label: "Heart",
    title: "Oud · Damask Rose",
    body: "The resinous centre — where the extrait reveals its architecture.",
    pos: "right-[1%] top-[38%]",
    size: "w-[220px]",
  },
  {
    id: "base",
    label: "Base",
    title: "Black Amber · Leather",
    body: "A dry, warm trail that survives a full day and an evening.",
    pos: "left-[6%] bottom-[16%]",
    size: "w-[210px]",
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [lowPower, setLowPower] = useState(false);
  const [compact, setCompact] = useState(false);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // feed the R3F scene a smoothed 0-1 progress value
  useEffect(() => {
    let raf = 0;
    let current = 0;
    const loop = () => {
      const target = scrollYProgress.get();
      current += (target - current) * 0.12;
      scrollRef.current = current;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  useEffect(() => {
    // only real hardware limits or reduced-motion fall back to the still image
    setLowPower(isLowPowerDevice() || isSoftwareGL() || Boolean(reduced));
    setCompact(isCompactViewport());
  }, [reduced]);

  const pointer = useSmoothPointer(95, 24);
  const glowX = useTransform(pointer.x, [-1, 1], [22, -22]);
  const glowY = useTransform(pointer.y, [-1, 1], [16, -16]);
  const noteX = useTransform(pointer.x, [-1, 1], [-14, 14]);
  const noteY = useTransform(pointer.y, [-1, 1], [-10, 10]);
  const ribbonX = useTransform(pointer.x, [-1, 1], [-30, 30]);

  const copyY = useTransform(scrollYProgress, [0, 0.75], [0, -70]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const noteOpacity = useTransform(scrollYProgress, [0, 0.22], [0.7, 1]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* ── atmosphere ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#1d1418_0%,#0b0b0d_46%,#0b0b0d_100%)]" />
        <motion.div
          style={reduced ? undefined : { x: glowX, y: glowY }}
          className="absolute left-[8%] top-[14%] h-[46vw] w-[46vw] max-h-[620px] max-w-[620px] rounded-full bg-[#2a080c]/45 blur-[120px]"
        />
        <motion.div
          style={reduced ? undefined : { x: glowY, y: glowX }}
          className="absolute right-[2%] top-[34%] h-[38vw] w-[38vw] max-h-[520px] max-w-[520px] rounded-full bg-[#c87d32]/10 blur-[130px]"
        />
        <motion.div
          style={reduced ? undefined : { x: glowX, y: glowY }}
          className="absolute bottom-[-12%] left-[26%] h-[34vw] w-[34vw] max-h-[440px] max-w-[440px] rounded-full bg-[#11382d]/22 blur-[120px]"
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.55) 1px, transparent 1px)",
            backgroundSize: "84px 84px",
            maskImage: "radial-gradient(70% 60% at 50% 40%, #000 0%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(70% 60% at 50% 40%, #000 0%, transparent 78%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-8 px-5 lg:grid-cols-[1.02fr_0.98fr] lg:gap-4">
        {/* ── copy column ── */}
        <motion.div
          style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
          className="relative z-20 order-2 flex flex-col items-start lg:order-1 lg:pt-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-gold/[0.06] px-3.5 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold/90">
              Maison de Parfum · Est. Gazipur
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.55rem,7.2vw,5.15rem)] leading-[0.96] tracking-[-0.02em] text-bone">
            {["Essence of", "Timeless"].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span
                className="block font-editorial italic text-gold-gradient"
                initial={{ y: "108%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Luxury
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.66 }}
            className="mt-6 max-w-[30rem] text-[14.5px] leading-[1.75] text-ash/85 sm:text-[15.5px]"
          >
            Authentic designer-inspired &amp; niche fragrances crafted for lasting
            impressions across Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-9 flex w-full flex-col gap-3 sm:flex-row sm:items-center"
          >
            <ButtonLink href="#collection" size="lg" className="w-full sm:w-auto">
              Explore Collection
              <Sparkles className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#finder" variant="glass" size="lg" className="w-full sm:w-auto">
              Find Your Scent
            </ButtonLink>
            <a
              href={waLink("Hi Genesia Aroma, I'd like a fragrance recommendation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 text-[12px] font-medium text-emerald-300/85 transition-colors hover:text-emerald-200 sm:ml-1"
            >
              <MessageCircle className="h-4 w-4" />
              Order via WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 backdrop-blur-md">
              <div className="flex -space-x-1.5">
                {["#3d0d13", "#5c3a1a", "#11382d", "#2a080c"].map((c, i) => (
                  <span
                    key={c}
                    className="grid h-6 w-6 place-items-center rounded-full border border-obsidian text-[8px] font-semibold text-bone/80"
                    style={{ background: `linear-gradient(140deg, ${c}, #0b0b0d)`, zIndex: 4 - i }}
                  >
                    {["TR", "NJ", "AZ", "FA"][i]}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-bone/85">
                  {BRAND.recommended} Recommended
                </span>
              </div>
            </div>
            <span className="flex items-center gap-1.5 text-[11.5px] text-ash/70">
              <BadgeCheck className="h-3.5 w-3.5 text-gold/70" />
              {BRAND.community} Happy Fragrance Lovers
            </span>
          </motion.div>
        </motion.div>

        {/* ── 3D bottle column ── */}
        <div className="relative order-1 min-h-[46vh] w-full lg:order-2 lg:min-h-[74vh]">
          <div className="absolute inset-0 -mx-8 lg:mx-0" data-hero-stage>
            <HeroScene scrollRef={scrollRef} lowPower={lowPower} compact={compact} />
          </div>

          {/* floating fragrance-note glass cards */}
          <motion.div
            aria-hidden
            style={reduced ? undefined : { opacity: noteOpacity, x: noteX, y: noteY }}
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            {NOTES.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, delay: 1.35 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute ${n.pos} ${n.size}`}
              >
                <div className="glass rounded-2xl p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-gold/80">
                      {n.label}
                    </span>
                    <span className="font-display text-[10px] text-bone/25">0{i + 1}</span>
                  </div>
                  <p className="font-display text-[13.5px] leading-tight text-bone">{n.title}</p>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-ash/70">{n.body}</p>
                  <div className="mt-3 flex gap-1">
                    {[0.9, 0.7, 0.5, 0.35, 0.22, 0.14, 0.08].map((o, j) => (
                      <span
                        key={j}
                        className="h-[3px] flex-1 rounded-full bg-gold"
                        style={{ opacity: o }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* rising scent trails — pure CSS, sits over the canvas */}
          <motion.div
            aria-hidden
            style={reduced ? undefined : { x: ribbonX }}
            className="pointer-events-none absolute inset-x-0 top-4 z-10 hidden h-[62%] justify-center gap-6 opacity-70 lg:flex"
          >
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="block w-px origin-bottom rounded-full"
                style={{
                  background:
                    "linear-gradient(to top, rgba(212,175,55,0) 0%, rgba(212,175,55,0.42) 38%, rgba(232,205,125,0.16) 74%, rgba(212,175,55,0) 100%)",
                }}
                animate={
                  reduced
                    ? undefined
                    : {
                        scaleY: [0.72, 1, 0.8],
                        scaleX: [1, 2.6, 1],
                        y: [10, -26, 10],
                        opacity: [0.18, 0.72, 0.18],
                      }
                }
                transition={{
                  duration: 6.5 + i * 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.85,
                }}
              />
            ))}
          </motion.div>

          {/* interaction hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="pointer-events-none absolute inset-x-0 bottom-1 z-20 flex justify-center lg:hidden"
          >
            <span className="rounded-full border border-white/12 bg-obsidian/60 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-ash/60 backdrop-blur-md">
              Drag the bottle
            </span>
          </motion.div>

          {/* product chip bottom right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.25 }}
            className="absolute bottom-2 right-2 z-20 hidden lg:block"
          >
            <div className="glass-dark flex items-center gap-3 rounded-xl px-3.5 py-2.5">
              <span className="h-8 w-px bg-gold/30" />
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-gold/70">Now Showing</p>
                <p className="font-display text-[13px] text-bone">{heroProduct.name}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* mobile: compact note strip */}
      <div className="relative mx-auto mt-8 max-w-[1340px] px-5 lg:hidden">
        <div className="no-scrollbar mask-fade-x -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
          {NOTES.map((n) => (
            <div key={n.id} className="glass min-w-[190px] shrink-0 rounded-xl px-3.5 py-3">
              <p className="text-[8.5px] uppercase tracking-[0.3em] text-gold/80">{n.label}</p>
              <p className="mt-1 font-display text-[12.5px] text-bone">{n.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#notes"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-label="Scroll to scent notes"
      >
        <span className="text-[8.5px] uppercase tracking-[0.4em] text-ash/50">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-8 w-8 place-items-center rounded-full border border-gold/25 text-gold/70"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>

      {/* marquee ribbon */}
      <div className="relative mt-14 border-y border-white/[0.06] bg-white/[0.014] py-3">
        <div className="mask-fade-x flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
            {[
              "Authentic Extrait de Parfum",
              "Cash on Delivery Nationwide",
              "27K+ Community",
              "Free Delivery Over ৳3,000",
              "Sreepur · Gazipur",
              "100% Recommended",
              "Decants Available",
            ]
              .concat([
                "Authentic Extrait de Parfum",
                "Cash on Delivery Nationwide",
                "27K+ Community",
                "Free Delivery Over ৳3,000",
                "Sreepur · Gazipur",
                "100% Recommended",
                "Decants Available",
              ])
              .map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="flex shrink-0 items-center gap-10 text-[10px] uppercase tracking-[0.34em] text-ash/45"
                >
                  {t}
                  <span className="h-1 w-1 rounded-full bg-gold/50" />
                </span>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
