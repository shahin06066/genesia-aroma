"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { MessageCircle, Check } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { waLink } from "@/lib/data";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gold-gradient"
      style={{ scaleX: width }}
    />
  );
}

export function FloatingWhatsApp() {
  const { cartOpen, searchOpen, quickView } = useStore();
  const hidden = cartOpen || searchOpen || Boolean(quickView);
  return (
    <AnimatePresence>
      {!hidden && (
        <motion.a
          href={waLink("Hi Genesia Aroma! I'd like to order a fragrance.")}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-5 right-4 z-[75] flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-[#0f3a2e]/92 px-3.5 py-3 text-emerald-50 shadow-[0_18px_50px_-18px_rgba(16,185,129,0.5)] backdrop-blur-xl transition-colors hover:bg-[#14493a] sm:bottom-6 sm:right-6"
          aria-label="Chat on WhatsApp"
        >
          <span className="relative grid place-items-center">
            <span className="absolute h-8 w-8 animate-pulse-ring rounded-full bg-emerald-400/30" />
            <MessageCircle className="relative h-[18px] w-[18px]" />
          </span>
          <span className="hidden text-[11.5px] font-medium tracking-wide sm:inline">
            Chat with us
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="glass-dark pointer-events-none fixed left-1/2 top-[86px] z-[96] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.9)]"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 text-gold">
            <Check className="h-3 w-3" />
          </span>
          <span className="whitespace-nowrap text-[11.5px] text-bone/90">{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
