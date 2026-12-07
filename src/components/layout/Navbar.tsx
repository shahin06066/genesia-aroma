"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Search, ShoppingBag, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useStore } from "@/components/providers/StoreProvider";
import { BRAND, waLink } from "@/lib/data";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Shop", href: "#collection" },
  { label: "Collections", href: "#collections" },
  { label: "Fragrance Finder", href: "#finder" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { count, setCartOpen, setSearchOpen } = useStore();
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const last = useRef(0);
  const [bump, setBump] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setCondensed(y > 40);
    setHidden(y > 260 && y > last.current);
    last.current = y;
  });

  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 480);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !menuOpen ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          className={cn(
            "mx-auto flex max-w-[1340px] items-center justify-between gap-4 rounded-2xl px-3.5 transition-all duration-500 sm:px-5",
            condensed
              ? "glass-dark py-2.5 shadow-[0_18px_60px_-24px_rgba(0,0,0,0.9)]"
              : "glass py-3",
          )}
        >
          <Link href="/" aria-label="Genesia Aroma home" className="shrink-0">
            <Logo compact={condensed} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="group relative block px-3.5 py-2 text-[12.5px] font-medium tracking-[0.04em] text-bone/75 transition-colors hover:text-bone"
                >
                  {l.label}
                  <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gold/70 transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={waLink("Hello Genesia Aroma! I would like to order a fragrance.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-full border border-moss/70 bg-moss/30 px-3.5 py-2 text-[11.5px] font-medium text-emerald-100/90 transition-all hover:border-emerald-500/60 hover:bg-moss/55 sm:flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
              <span className="hidden xl:inline">Order via WhatsApp</span>
              <span className="xl:hidden">WhatsApp</span>
              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search fragrances"
              className="grid h-9 w-9 place-items-center rounded-full text-bone/70 transition-colors hover:bg-white/5 hover:text-bone"
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag, ${count} items`}
              className={cn(
                "relative grid h-9 w-9 place-items-center rounded-full text-bone/70 transition-colors hover:bg-white/5 hover:text-bone",
                bump && "text-gold",
              )}
            >
              <ShoppingBag className="h-[17px] w-[17px]" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute -right-0.5 -top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-gold-gradient px-1 text-[9.5px] font-bold text-obsidian"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-full text-bone/80 transition-colors hover:bg-white/5 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass-dark mx-auto mt-2 max-w-[1340px] overflow-hidden rounded-2xl p-2 lg:hidden"
            >
              <ul className="flex flex-col">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] text-bone/85 transition-colors hover:bg-white/5 hover:text-bone"
                    >
                      {l.label}
                      <span className="text-[10px] tracking-[0.3em] text-gold/40">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={waLink("Hello Genesia Aroma! I would like to order a fragrance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-moss/40 px-4 py-3.5 text-[13px] font-medium text-emerald-100"
              >
                <MessageCircle className="h-4 w-4" /> Order via WhatsApp · {BRAND.whatsapp}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
