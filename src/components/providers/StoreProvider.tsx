"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { products, type BottleSize, type Product } from "@/lib/products";
import { BRAND } from "@/lib/data";
import { pauseScroll, resumeScroll } from "@/lib/lenis";

export interface CartLine {
  key: string;
  productId: string;
  size: BottleSize;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  hydrated: boolean;
}

type Action =
  | { type: "hydrate"; lines: CartLine[] }
  | { type: "add"; productId: string; size: BottleSize; qty?: number }
  | { type: "remove"; key: string }
  | { type: "qty"; key: string; qty: number }
  | { type: "clear" };

const STORAGE_KEY = "genesia.cart.v1";

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "hydrate":
      return { lines: action.lines, hydrated: true };
    case "add": {
      const key = `${action.productId}-${action.size}`;
      const existing = state.lines.find((l) => l.key === key);
      const lines = existing
        ? state.lines.map((l) =>
            l.key === key ? { ...l, qty: Math.min(9, l.qty + (action.qty ?? 1)) } : l,
          )
        : [
            ...state.lines,
            { key, productId: action.productId, size: action.size, qty: action.qty ?? 1 },
          ];
      return { ...state, lines };
    }
    case "remove":
      return { ...state, lines: state.lines.filter((l) => l.key !== action.key) };
    case "qty":
      return {
        ...state,
        lines:
          action.qty <= 0
            ? state.lines.filter((l) => l.key !== action.key)
            : state.lines.map((l) =>
                l.key === action.key ? { ...l, qty: Math.min(9, action.qty) } : l,
              ),
      };
    case "clear":
      return { ...state, lines: [] };
    default:
      return state;
  }
}

export interface DetailedLine extends CartLine {
  product: Product;
  unit: number;
  total: number;
}

interface StoreContextValue {
  lines: DetailedLine[];
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  freeDeliveryGap: number;
  freeDeliveryPct: number;
  hydrated: boolean;
  add: (productId: string, size: BottleSize, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  quickView: string | null;
  setQuickView: (id: string | null) => void;
  lastAdded: { key: string; productId: string } | null;
  toast: string | null;
  notify: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [], hydrated: false });
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [lastAdded, setLastAdded] = useState<{ key: string; productId: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
      dispatch({ type: "hydrate", lines: Array.isArray(parsed) ? parsed : [] });
    } catch {
      dispatch({ type: "hydrate", lines: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
    } catch {
      /* storage unavailable */
    }
  }, [state.lines, state.hydrated]);

  // lock scroll for overlays
  useEffect(() => {
    const open = cartOpen || searchOpen || Boolean(quickView);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) pauseScroll();
    else resumeScroll();
    return () => {
      document.body.style.overflow = "";
      resumeScroll();
    };
  }, [cartOpen, searchOpen, quickView]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((msg: string) => setToast(msg), []);

  const lines = useMemo<DetailedLine[]>(
    () =>
      state.lines
        .map((l) => {
          const product = products.find((p) => p.id === l.productId);
          if (!product) return null;
          const unit = product.prices[l.size];
          return { ...l, product, unit, total: unit * l.qty };
        })
        .filter((l): l is DetailedLine => Boolean(l)),
    [state.lines],
  );

  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const freeDeliveryGap = Math.max(0, BRAND.freeDeliveryOver - subtotal);
  const freeDeliveryPct = Math.min(100, (subtotal / BRAND.freeDeliveryOver) * 100);
  const delivery = subtotal === 0 || freeDeliveryGap === 0 ? 0 : 70;

  const add = useCallback(
    (productId: string, size: BottleSize, qty?: number) => {
      dispatch({ type: "add", productId, size, qty });
      setLastAdded({ key: `${productId}-${size}`, productId });
      const p = products.find((x) => x.id === productId);
      setToast(`${p?.name ?? "Item"} · ${size}ml added to your bag`);
      setCartOpen(true);
    },
    [],
  );

  const value: StoreContextValue = {
    lines,
    count,
    subtotal,
    delivery,
    total: subtotal + delivery,
    freeDeliveryGap,
    freeDeliveryPct,
    hydrated: state.hydrated,
    add,
    remove: (key) => dispatch({ type: "remove", key }),
    setQty: (key, qty) => dispatch({ type: "qty", key, qty }),
    clear: () => dispatch({ type: "clear" }),
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    quickView,
    setQuickView,
    lastAdded,
    toast,
    notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
