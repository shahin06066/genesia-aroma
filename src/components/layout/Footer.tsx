"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  MessageCircle,
  Truck,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { Emblem } from "@/components/ui/Logo";
import { BRAND, waLink } from "@/lib/data";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14.2 8.4h2.3V5.3c-.4-.05-1.7-.16-3.2-.16-3.2 0-5.3 1.9-5.3 5.4v2.5H5.4v3.4H8v8.9h3.6v-8.9h2.8l.4-3.4h-3.2v-2.2c0-1 .3-1.6 1.6-1.6Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const QUICK = [
  { label: "Shop All", href: "#collection" },
  { label: "Best Sellers", href: "#collection" },
  { label: "Decants & Travel", href: "#collection" },
  { label: "Fragrance Finder", href: "#finder" },
  { label: "Reviews", href: "#reviews" },
];

const HELP = [
  { label: "Delivery & COD", href: "#contact" },
  { label: "Authenticity Promise", href: "#contact" },
  { label: "Exchange Policy", href: "#contact" },
  { label: "Bulk & Gifting", href: "#contact" },
  { label: "Track My Order", href: "#contact" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[linear-gradient(180deg,#0b0b0d_0%,#120c0f_52%,#0b0b0d_100%)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-[#2a080c]/40 blur-[110px]" />
      </div>

      {/* CTA band */}
      <div className="relative mx-auto max-w-[1340px] px-5 pb-4 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass relative overflow-hidden rounded-[26px] px-5 py-9 sm:px-10 sm:py-12"
        >
          <div
            aria-hidden
            className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gold/12 blur-[80px]"
          />
          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <p className="text-[9.5px] uppercase tracking-[0.4em] text-gold/70">
                Concierge Service
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.1] text-bone">
                Not sure what to buy?{" "}
                <span className="font-editorial italic text-gold-gradient">Message us.</span>
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-ash/70">
                Tell us the occasion and budget on WhatsApp — our team replies within minutes
                with two or three bottles worth considering.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <a
                href={waLink("Hi Genesia Aroma! I need help choosing a fragrance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#0f3a2e] px-6 py-3.5 text-[12.5px] font-medium text-emerald-50 transition-colors hover:bg-[#14493a]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp {BRAND.whatsapp}
              </a>
              <a
                href="#collection"
                className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-[12.5px] font-medium text-bone transition-colors hover:border-gold/40"
              >
                Browse Collection <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* main columns */}
      <div className="relative mx-auto max-w-[1340px] px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Emblem size={44} />
              <div>
                <p className="font-display text-[17px] tracking-[0.2em] text-bone">GENESIA</p>
                <p className="mt-0.5 text-[8px] tracking-[0.5em] text-gold/70">A R O M A</p>
              </div>
            </div>
            <p className="mt-5 max-w-[300px] text-[12px] leading-[1.8] text-ash/65">
              A Gazipur-based perfumery house crafting authentic designer-inspired and niche
              extraits for Bangladesh. Built on a 27,000-strong community of fragrance lovers.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ash/70 transition-all hover:border-gold/40 hover:text-gold"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ash/70 transition-all hover:border-gold/40 hover:text-gold"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={waLink("Hello Genesia Aroma")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ash/70 transition-all hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[9.5px] uppercase tracking-[0.32em] text-gold/70">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-[12px] text-ash/65 transition-colors hover:text-bone"
                  >
                    {l.label}
                    <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[9.5px] uppercase tracking-[0.32em] text-gold/70">Support</h4>
            <ul className="mt-4 space-y-2.5">
              {HELP.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-[12px] text-ash/65 transition-colors hover:text-bone"
                  >
                    {l.label}
                    <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[9.5px] uppercase tracking-[0.32em] text-gold/70">Visit & Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" />
                <span className="text-[12px] leading-relaxed text-ash/70">
                  {BRAND.address}
                  <span className="mt-0.5 block text-[10.5px] text-smoke">
                    Flagship studio · appointment recommended
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={waLink("Hello Genesia Aroma")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 text-[12px] text-ash/70 transition-colors hover:text-emerald-300"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" />
                  {BRAND.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex gap-2.5 text-[12px] text-ash/70 transition-colors hover:text-gold"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" />
                  {BRAND.email}
                </a>
              </li>
              <li className="flex gap-2.5 text-[12px] text-ash/70">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" />
                {BRAND.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* trust strip */}
        <div className="mt-12 grid gap-2.5 border-y border-white/[0.06] py-5 sm:grid-cols-3">
          {[
            { icon: Truck, title: "Nationwide COD", sub: "1–3 days · inspect before paying" },
            { icon: ShieldCheck, title: "100% Authentic", sub: "Batch-verified extrait & EDP" },
            { icon: CreditCard, title: "bKash · Nagad · COD", sub: "No advance payment required" },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.title} className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/8 bg-white/[0.025] text-gold/70">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[11.5px] font-medium text-bone/85">{t.title}</p>
                  <p className="text-[10px] text-smoke">{t.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[10.5px] text-smoke sm:flex-row">
          <p>© {new Date().getFullYear()} Genesia Aroma. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#contact" className="transition-colors hover:text-ash">
              Privacy Policy
            </a>
            <a href="#contact" className="transition-colors hover:text-ash">
              Terms of Service
            </a>
            <span className="hidden items-center gap-1.5 sm:flex">
              Crafted in Gazipur, Bangladesh
            </span>
          </div>
        </div>
      </div>

      {/* oversized watermark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden px-3"
        style={{ maskImage: "linear-gradient(180deg,#000,transparent)", WebkitMaskImage: "linear-gradient(180deg,#000,transparent)" }}
      >
        <p className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,15vw,13rem)] leading-[0.8] tracking-[0.02em] text-white/[0.028]">
          GENESIA AROMA
        </p>
      </div>
    </footer>
  );
}
