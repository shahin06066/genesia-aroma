"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "span" | "li" | "section" | "header";
}

export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: 0.05 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  italic,
  blurb,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  blurb?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.42em] text-gold/80">
          <span className="h-px w-8 bg-gold/45" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.06] text-bone">
          {title}{" "}
          {italic ? (
            <span className="font-editorial italic text-gold-gradient">{italic}</span>
          ) : null}
        </h2>
      </Reveal>
      {blurb ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "max-w-xl text-[14.5px] leading-relaxed text-ash/85",
              align === "center" && "mx-auto",
            )}
          >
            {blurb}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
