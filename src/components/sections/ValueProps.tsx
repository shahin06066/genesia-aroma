"use client";

import { motion } from "framer-motion";
import { FlaskConical, PackageCheck, Wallet, Headphones } from "lucide-react";
import { SectionHeading } from "@/components/ui/Reveal";

const PROPS = [
  {
    icon: FlaskConical,
    title: "Built at full concentration",
    body: "No dilution, no fillers. Every Genesia bottle is an extrait or EDP at 18–30% oil — the difference you notice at hour nine.",
    stat: "18–30%",
    statLabel: "fragrance oil",
  },
  {
    icon: PackageCheck,
    title: "Authenticity, batch verified",
    body: "Each order ships with a batch card and a 2ml sample of the house best seller so you can test before you commit.",
    stat: "100%",
    statLabel: "authentic",
  },
  {
    icon: Wallet,
    title: "Cash on delivery, nationwide",
    body: "Dhaka and Gazipur from ৳70, all 64 districts covered. Inspect the bottle at your door before you pay the courier.",
    stat: "1–3",
    statLabel: "days delivery",
  },
  {
    icon: Headphones,
    title: "A concierge, not a chatbot",
    body: "Message WhatsApp and a real person from our Sreepur studio replies — usually within minutes, seven days a week.",
    stat: "< 10",
    statLabel: "min reply",
  },
];

export function ValueProps() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,#120e10_0%,#0b0b0d_64%)]" />
      </div>
      <div className="mx-auto max-w-[1340px] px-5">
        <SectionHeading
          align="center"
          eyebrow="Why Genesia"
          title="Luxury is a standard,"
          italic="not a price."
          blurb="Four commitments behind every bottle that leaves Sreepur."
        />
        <div className="mt-11 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROPS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-[20px] border border-white/[0.075] bg-white/[0.02] p-5 transition-colors hover:border-gold/28 hover:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/20 bg-gold/[0.07] text-gold/85">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="text-right">
                    <p className="font-display text-[18px] leading-none text-gold-gradient">
                      {p.stat}
                    </p>
                    <p className="mt-1 text-[8.5px] uppercase tracking-[0.2em] text-smoke">
                      {p.statLabel}
                    </p>
                  </div>
                </div>
                <h3 className="mt-4 font-display text-[15.5px] leading-snug text-bone">
                  {p.title}
                </h3>
                <p className="mt-2 text-[11.5px] leading-[1.72] text-ash/65">{p.body}</p>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-14 -right-10 h-28 w-28 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
