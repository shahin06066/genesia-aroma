# Genesia Aroma — Luxury Perfumery Storefront

A dark-luxury, 3D-animated e-commerce experience for **Genesia Aroma**, a premium perfumery house in Sreepur, Gazipur, Bangladesh.

> **Essence of Timeless Luxury** — authentic designer-inspired & niche fragrances crafted for lasting impressions across Bangladesh.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) |
| Motion | Framer Motion (60fps transitions, scroll-linked values) |
| 3D | Three.js via `@react-three/fiber` + `@react-three/drei` |
| Icons | lucide-react |
| Smooth scroll | Lenis |

## Run it

```bash
cd genesia-aroma
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

No environment variables or external assets are required — fonts are self-hosted through `next/font`, and every visual (bottle, glass, gold mist, smoke) is generated procedurally.

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `obsidian` | `#0B0B0D` | page background |
| `espresso` | `#161418` | secondary surface |
| `velvet` | `#2A080C` | deep maroon glow / cards |
| `gold` | `#D4AF37` | primary accent, CTAs |
| `ember` | `#C87D32` | amber glow, "best seller" |
| `moss` | `#11382D` | emerald highlight, WhatsApp/trust |
| `bone` / `ash` / `smoke` | `#F4EFE6` / `#A9A29A` / `#6F6862` | type hierarchy |

Typography: **Playfair Display** (headlines), **Cormorant Garamond** italic (editorial accents), **Plus Jakarta Sans** (UI + pricing).

Reusable utilities live in `globals.css`: `.glass`, `.glass-dark`, `.text-gold-gradient`, `.bg-gold-gradient`, `.grain`, `.mask-fade-x`, `.clip-corner`.

---

## What's implemented

### 1. 3D interactive hero (`src/components/three/`)

- **`PerfumeBottle.tsx`** — photorealistic flacon: `MeshTransmissionMaterial` glass shell, a physical-material liquid core with `attenuationColor`, metallic gold base band / neck ring / cap, a canvas-generated gold-on-black label texture, an engraved monogram on the reverse, a scroll-driven **cap lift**, and a **cursor-following spotlight** plus directional accents.
- **`GoldMist.tsx`** — 190 instanced additive motes drifting upward with per-instance colour (`setColorAt`), plus three drifting `SmokeVeil` planes for volumetric depth.
- **`HeroScene.tsx`** — canvas shell with adaptive DPR, `frameloop` suspended when scrolled out of view, pointer smoothing, and a graceful **SVG flacon fallback** for low-power devices (`hardwareConcurrency <= 4`, `deviceMemory <= 4`, small screens) or `prefers-reduced-motion`.
- Scroll progress from Framer Motion is smoothed into a ref and consumed inside `useFrame`, so the bottle rotates ~200°, the camera dollies, and the glass note cards fade in — all without React re-renders.

### 2. Navigation & overlays

- Glassmorphic sticky navbar that condenses and hides-on-scroll, with logo + emblem, anchor links, search, cart badge with bump animation, and a direct WhatsApp quick-order pill (mobile menu includes the full number).
- ⌘K / Ctrl-K search modal across names, houses, accords and notes.
- Cart drawer, Quick View modal, toast, scroll-progress bar and a floating WhatsApp button.

### 3. Scent notes + Fragrance Finder

- Six accord cards (wood, oud, amber, floral, citrus, spice) with hover-driven mist/sound-wave micro-animations and "found in" reveals.
- 3-step quiz (Occasion → Mood → Intensity) scored against the whole house by a weighted matcher (`recommendProducts`, `matchPercentage` in `src/lib/data.ts`), with a blur-and-slide reveal, rotating bottle artwork and one-tap add-to-bag.

### 4. Catalog

- 12 products across **Men's Signature, Women's Luxe, Unisex Oud, Decants / Travel** and **Best Sellers**.
- Pointer-driven 3D tilt with a cursor-following gold sheen, concentration badges, 30/50/100ml selector with live BDT pricing, quick view, save, skeleton loaders on filter change, and animated layout transitions.

### 5. Social proof

- 100% recommended block with star distribution bars, community stats, and six verified testimonials (tiers, locations, purchased products).

### 6. Bangladesh checkout

- Slide-over drawer with a **free-delivery progress bar** (threshold ৳3,000).
- Two-step flow: bag → one-page form (name, 11-digit BD phone with `+880` prefix, district selector of 20 districts with per-district delivery charges, area datalist, full address, order note, COD / bKash / Nagad).
- Validation, simulated order placement with an order number, and an **instant WhatsApp handoff** that pre-fills the full order summary to `+880 1761-154124`.

### 7. Footer

- WhatsApp concierge CTA band, store address (Sreepur, Gazipur 1744), Facebook/Instagram/WhatsApp links, quick links, support links, trust strip and an oversized brand watermark.

### Polish

Lenis inertial scrolling (paused while overlays are open and for anchor jumps), custom cursor ring + dot on fine pointers, entrance reveals, magnetic hover states, marquee ribbon, `prefers-reduced-motion` support, and a mobile-first responsive layout.

---

## Cart persistence

The bag is stored in `localStorage` under `genesia.cart.v1` and rehydrated through the `StoreProvider` reducer, so it survives reloads. All checkout logic is client-side — wire `placeOrder` in `src/components/cart/CartDrawer.tsx` to your own API/Sheets/ERP endpoint when you go live.

## Where to edit content

| What | File |
| --- | --- |
| Products, prices, notes, palettes | `src/lib/products.ts` |
| Brand info, reviews, quiz logic, districts | `src/lib/data.ts` |
| Palette, typography, glass utilities | `src/app/globals.css` |
| Section order | `src/app/page.tsx` |
