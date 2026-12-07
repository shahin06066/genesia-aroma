"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  ChevronLeft,
  Check,
  MessageCircle,
  Banknote,
  Smartphone,
  PartyPopper,
  MapPin,
  Loader2,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { BottleThumb } from "@/components/ui/BottleThumb";
import { Button } from "@/components/ui/Button";
import { bdt, cn } from "@/lib/utils";
import { BRAND, DISTRICTS, AREAS, DEFAULT_AREAS, waLink } from "@/lib/data";

type Stage = "bag" | "checkout" | "success";
type Payment = "cod" | "bkash" | "nagad";

interface FormState {
  name: string;
  phone: string;
  district: string;
  area: string;
  address: string;
  note: string;
  payment: Payment;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  district: "Dhaka",
  area: "",
  address: "",
  note: "",
  payment: "cod",
};

function Field({
  label,
  children,
  error,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.24em] text-ash/60">
        {label}
        {hint && <span className="normal-case tracking-normal text-smoke">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[10.5px] text-red-400/90">{error}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.035] px-3.5 py-2.5 text-[12.5px] text-bone placeholder:text-smoke/70 transition-colors focus:border-gold/45 focus:bg-white/[0.055] focus:outline-none";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    lines,
    subtotal,
    count,
    setQty,
    remove,
    clear,
    freeDeliveryGap,
    freeDeliveryPct,
  } = useStore();

  const [stage, setStage] = useState<Stage>("bag");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderNo, setOrderNo] = useState("");

  useEffect(() => {
    if (cartOpen) {
      setStage((s) => (s === "success" ? "bag" : s));
    }
  }, [cartOpen]);

  const district = DISTRICTS.find((d) => d.name === form.district);
  const areaOptions = AREAS[form.district] ?? DEFAULT_AREAS;
  const finalDelivery = subtotal === 0 ? 0 : freeDeliveryGap === 0 ? 0 : (district?.charge ?? 90);
  const grandTotal = subtotal + finalDelivery;

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const orderMessage = useMemo(() => {
    const items = lines
      .map((l) => `• ${l.product.name} — ${l.size}ml × ${l.qty} — ${bdt(l.total)}`)
      .join("\n");
    return [
      `*New Order — Genesia Aroma*`,
      orderNo ? `Order: ${orderNo}` : "",
      "",
      items,
      "",
      `Subtotal: ${bdt(subtotal)}`,
      `Delivery (${form.district}): ${finalDelivery === 0 ? "Free" : bdt(finalDelivery)}`,
      `*Total: ${bdt(grandTotal)}*`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}, ${form.area || "—"}, ${form.district}`,
      `Payment: ${form.payment === "cod" ? "Cash on Delivery" : form.payment === "bkash" ? "bKash" : "Nagad"}`,
      form.note ? `Note: ${form.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [lines, subtotal, finalDelivery, grandTotal, form, orderNo]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = "Please enter your full name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 11 || !digits.startsWith("01"))
      e.phone = "Enter a valid 11-digit BD number (e.g. 017XXXXXXXX).";
    if (!form.area.trim()) e.area = "Select or type your area.";
    if (form.address.trim().length < 10) e.address = "Add a full address — house, road, landmark.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) return;
    setSubmitting(true);
    const no = `GA-${Date.now().toString().slice(-6)}`;
    setTimeout(() => {
      setOrderNo(no);
      setSubmitting(false);
      setStage("success");
      clear();
    }, 1300);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-[90]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 330, damping: 36 }}
            className="glass-dark absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-gold/15 sm:max-w-[452px]"
            aria-label="Shopping bag"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-white/8 px-4 py-4">
              {stage === "checkout" && (
                <button
                  onClick={() => setStage("bag")}
                  aria-label="Back to bag"
                  className="grid h-8 w-8 place-items-center rounded-full text-ash transition-colors hover:bg-white/5 hover:text-bone"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
              <div className="flex-1">
                <h2 className="font-display text-[16px] text-bone">
                  {stage === "bag" ? "Your Bag" : stage === "checkout" ? "Checkout" : "Order Confirmed"}
                </h2>
                <p className="text-[10px] uppercase tracking-[0.24em] text-smoke">
                  {stage === "success"
                    ? "Thank you"
                    : `${count} item${count === 1 ? "" : "s"} · ${bdt(subtotal)}`}
                </p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="grid h-8 w-8 place-items-center rounded-full text-ash transition-colors hover:bg-white/5 hover:text-bone"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* free delivery progress */}
            {stage !== "success" && lines.length > 0 && (
              <div className="border-b border-white/8 px-4 py-3">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="flex items-center gap-1.5 text-ash/70">
                    <Truck className="h-3 w-3 text-gold/70" />
                    {freeDeliveryGap === 0
                      ? "You have unlocked free delivery"
                      : `Add ${bdt(freeDeliveryGap)} for free delivery`}
                  </span>
                  <span className="text-gold/80">{Math.round(freeDeliveryPct)}%</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full bg-gold-gradient"
                    animate={{ width: `${freeDeliveryPct}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            {/* body */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <AnimatePresence mode="wait">
                {stage === "bag" && (
                  <motion.div
                    key="bag"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="p-4"
                  >
                    {lines.length === 0 ? (
                      <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
                        <span className="grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
                          <Truck className="h-6 w-6 text-gold/50" />
                        </span>
                        <p className="mt-4 font-display text-[17px] text-bone">Your bag is empty</p>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-smoke">
                          The collection is waiting. Start with the best sellers or take the finder.
                        </p>
                        <Button
                          variant="glass"
                          size="md"
                          className="mt-5"
                          onClick={() => setCartOpen(false)}
                        >
                          Browse the collection
                        </Button>
                      </div>
                    ) : (
                      <ul className="space-y-2.5">
                        <AnimatePresence initial={false}>
                          {lines.map((l) => (
                            <motion.li
                              key={l.key}
                              layout
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: -24, height: 0, marginBottom: 0 }}
                              transition={{ duration: 0.3 }}
                              className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-2.5"
                            >
                              <div className="grid h-[74px] w-[58px] shrink-0 place-items-center rounded-xl bg-obsidian/60">
                                <BottleThumb product={l.product} className="h-[86%] w-auto" glow={false} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className="truncate text-[12.5px] font-medium text-bone">
                                      {l.product.name}
                                    </p>
                                    <p className="text-[10px] text-smoke">
                                      {l.size}ml · {l.product.concentration}
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => remove(l.key)}
                                    aria-label={`Remove ${l.product.name}`}
                                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-smoke transition-colors hover:bg-red-500/10 hover:text-red-400"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                  <div className="flex items-center gap-0.5 rounded-full border border-white/10 p-0.5">
                                    <button
                                      onClick={() => setQty(l.key, l.qty - 1)}
                                      aria-label="Decrease quantity"
                                      className="grid h-6 w-6 place-items-center rounded-full text-ash transition-colors hover:bg-white/8 hover:text-bone"
                                    >
                                      <Minus className="h-2.5 w-2.5" />
                                    </button>
                                    <span className="w-6 text-center text-[11px] text-bone">{l.qty}</span>
                                    <button
                                      onClick={() => setQty(l.key, l.qty + 1)}
                                      aria-label="Increase quantity"
                                      className="grid h-6 w-6 place-items-center rounded-full text-ash transition-colors hover:bg-white/8 hover:text-bone"
                                    >
                                      <Plus className="h-2.5 w-2.5" />
                                    </button>
                                  </div>
                                  <span className="text-[12px] font-semibold text-bone">
                                    {bdt(l.total)}
                                  </span>
                                </div>
                              </div>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                    )}

                    {lines.length > 0 && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-moss/15 px-3 py-2.5">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
                        <p className="text-[10.5px] leading-relaxed text-emerald-100/70">
                          Cash on delivery available nationwide · Inspect before you pay
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}

                {stage === "checkout" && (
                  <motion.div
                    key="checkout"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3.5 p-4"
                  >
                    <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-gold/[0.05] px-3 py-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold/80" />
                      <p className="text-[10.5px] text-gold/85">
                        Delivering from Sreepur, Gazipur · 1–3 days nationwide
                      </p>
                    </div>

                    <Field label="Full Name" error={errors.name}>
                      <input
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="e.g. Tanvir Rahman"
                        className={inputCls}
                        autoComplete="name"
                      />
                    </Field>

                    <Field label="Mobile Number" error={errors.phone} hint="For delivery calls">
                      <div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] transition-colors focus-within:border-gold/45">
                        <span className="border-r border-white/10 px-3 py-2.5 text-[12px] text-ash/60">
                          🇧🇩 +880
                        </span>
                        <input
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value.replace(/[^\d]/g, "").slice(0, 11))}
                          placeholder="01XXXXXXXXX"
                          inputMode="numeric"
                          className="w-full bg-transparent px-3 py-2.5 text-[12.5px] text-bone placeholder:text-smoke/70 focus:outline-none"
                          autoComplete="tel"
                        />
                      </div>
                    </Field>

                    <div className="grid grid-cols-2 gap-2.5">
                      <Field label="District" error={errors.district}>
                        <select
                          value={form.district}
                          onChange={(e) => {
                            set("district", e.target.value);
                            set("area", "");
                          }}
                          className={cn(inputCls, "appearance-none bg-espresso")}
                        >
                          {DISTRICTS.map((d) => (
                            <option key={d.name} value={d.name} className="bg-espresso">
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Area / Thana" error={errors.area}>
                        <input
                          value={form.area}
                          onChange={(e) => set("area", e.target.value)}
                          list="genesia-areas"
                          placeholder="e.g. Gulshan"
                          className={inputCls}
                        />
                        <datalist id="genesia-areas">
                          {areaOptions.map((a) => (
                            <option key={a} value={a} />
                          ))}
                        </datalist>
                      </Field>
                    </div>

                    <Field label="Full Address" error={errors.address} hint="House · Road · Landmark">
                      <textarea
                        value={form.address}
                        onChange={(e) => set("address", e.target.value)}
                        rows={2}
                        placeholder="House 12, Road 5, Block C, near ..."
                        className={cn(inputCls, "resize-none")}
                        autoComplete="street-address"
                      />
                    </Field>

                    <div>
                      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-ash/60">
                        Payment Method
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "cod", label: "Cash on Delivery", icon: Banknote, tint: "text-gold" },
                            { id: "bkash", label: "bKash", icon: Smartphone, tint: "text-[#e2136e]" },
                            { id: "nagad", label: "Nagad", icon: Smartphone, tint: "text-[#f6921e]" },
                          ] as const
                        ).map((p) => {
                          const Icon = p.icon;
                          const active = form.payment === p.id;
                          return (
                            <button
                              key={p.id}
                              onClick={() => set("payment", p.id)}
                              className={cn(
                                "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition-all",
                                active
                                  ? "border-gold/55 bg-gold/10"
                                  : "border-white/10 bg-white/[0.02] hover:border-white/25",
                              )}
                            >
                              <Icon className={cn("h-4 w-4", active ? p.tint : "text-ash/60")} />
                              <span
                                className={cn(
                                  "text-[9.5px] leading-tight",
                                  active ? "text-bone" : "text-ash/60",
                                )}
                              >
                                {p.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {form.payment !== "cod" && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-2 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-[10px] leading-relaxed text-ash/65"
                        >
                          We will send the {form.payment === "bkash" ? "bKash" : "Nagad"} merchant
                          number (01761-154124) on WhatsApp immediately after you place this order.
                        </motion.p>
                      )}
                    </div>

                    <Field label="Order Note" hint="Optional">
                      <input
                        value={form.note}
                        onChange={(e) => set("note", e.target.value)}
                        placeholder="Gift wrap, delivery time, etc."
                        className={inputCls}
                      />
                    </Field>

                    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                      <div className="flex justify-between text-[11.5px] text-ash/75">
                        <span>Subtotal ({count} items)</span>
                        <span>{bdt(subtotal)}</span>
                      </div>
                      <div className="mt-1.5 flex justify-between text-[11.5px] text-ash/75">
                        <span>Delivery · {form.district}</span>
                        <span className={finalDelivery === 0 ? "text-emerald-300" : ""}>
                          {finalDelivery === 0 ? "Free" : bdt(finalDelivery)}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-white/8 pt-2">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-ash/60">
                          Total
                        </span>
                        <span className="font-sans text-[16px] font-semibold text-gold">
                          {bdt(grandTotal)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {stage === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center px-6 py-14 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                      className="grid h-16 w-16 place-items-center rounded-full border border-gold/35 bg-gold/12 text-gold"
                    >
                      <Check className="h-7 w-7" />
                    </motion.span>
                    <h3 className="mt-5 font-display text-[21px] text-bone">Order Received</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-gold/70">
                      {orderNo}
                    </p>
                    <p className="mt-3 max-w-[280px] text-[12px] leading-relaxed text-ash/70">
                      Our team will confirm on WhatsApp within 30 minutes. Keep{" "}
                      <span className="text-bone">{form.phone || "your phone"}</span> reachable
                      for the delivery call.
                    </p>
                    <a
                      href={waLink(orderMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0f3a2e] px-5 py-3 text-[12.5px] font-medium text-emerald-50 transition-colors hover:bg-[#14493a]"
                    >
                      <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
                    </a>
                    <button
                      onClick={() => {
                        setStage("bag");
                        setForm(EMPTY);
                        setCartOpen(false);
                      }}
                      className="mt-3 text-[11.5px] text-ash/60 transition-colors hover:text-gold"
                    >
                      Continue shopping
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* footer */}
            {stage !== "success" && lines.length > 0 && (
              <div className="border-t border-white/8 p-4">
                {stage === "bag" ? (
                  <>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10.5px] uppercase tracking-[0.24em] text-ash/60">
                        Subtotal
                      </span>
                      <span className="font-sans text-[16px] font-semibold text-bone">
                        {bdt(subtotal)}
                      </span>
                    </div>
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={() => setStage("checkout")}
                    >
                      Secure Checkout
                    </Button>
                    <a
                      href={waLink(orderMessage || "Hi Genesia Aroma, I'd like to place an order.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/25 bg-[#0f3a2e]/70 px-5 py-2.5 text-[11.5px] font-medium text-emerald-100 transition-colors hover:bg-[#14493a]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Order directly on WhatsApp
                    </a>
                    <p className="mt-2.5 text-center text-[10px] text-smoke">
                      Free delivery over {bdt(BRAND.freeDeliveryOver)} · COD available
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="text-[10.5px] uppercase tracking-[0.24em] text-ash/60">
                        Total payable
                      </span>
                      <span className="font-sans text-[17px] font-semibold text-gold">
                        {bdt(grandTotal)}
                      </span>
                    </div>
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={placeOrder}
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Placing order…
                        </>
                      ) : (
                        <>
                          <PartyPopper className="h-4 w-4" /> Place Order ·{" "}
                          {form.payment === "cod" ? "COD" : form.payment === "bkash" ? "bKash" : "Nagad"}
                        </>
                      )}
                    </Button>
                    <a
                      href={waLink(orderMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/25 bg-[#0f3a2e]/70 px-5 py-2.5 text-[11.5px] font-medium text-emerald-100 transition-colors hover:bg-[#14493a]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Confirm Order on WhatsApp
                    </a>
                    <p className="mt-2 text-center text-[9.5px] leading-relaxed text-smoke">
                      By placing this order you agree to our delivery &amp; return policy.
                    </p>
                  </>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
