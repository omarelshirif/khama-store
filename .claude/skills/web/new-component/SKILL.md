---
name: new-component
description: Create a new React component with TypeScript for the KHAMA storefront frontend — English/LTR, minimalist black-on-white palette, Inter font. Not the navy/gold RTL palette used in other projects.
user-invocable: true
argument-hint: [ComponentName]
allowed-tools: Write, Read, Glob
---

Create a component following this project's actual conventions — verified against the live components, not assumed.

## Brand conventions (KHAMA, not a template default)

- `lang="en"`, no `dir="rtl"` — KHAMA is English-only.
- Palette: white background, near-black text (`text-black` / `text-black/60` / `text-black/80` for muted tones), black borders (`border-black`, `border-black/30` for inactive states) — no navy `#0f172a` / gold `#eab308`, that's a different project's brand.
- Font: Inter, via `next/font/google` in `app/layout.tsx` (`--font-inter` CSS variable) — don't introduce a second font.
- Uppercase, letter-spaced labels for nav/buttons/section headers (`text-sm uppercase tracking-wide`), matching the real khamaofficial.com's Shopify theme.
- Prices always go through `formatEGP()` from `lib/cart.ts` (`LE 1,760.00` style) — never format a price inline.

## Location

- Reusable primitive → `frontend/components/` (this project doesn't split `ui/`/`features/` — it's a small catalog site, keep it flat like the existing `ProductCard.tsx`, `Navbar.tsx`, `CartView.tsx`).

## Client vs Server component — the real gotcha in this repo

`lib/cart.ts` is imported by **both** Server Components (`ProductCard.tsx` uses `formatEGP`) and Client Components (anything needing live cart state). Keep it that way:

- Plain functions with no React import (`formatEGP`, `cartTotal`, `addToCart`, `readCart`, `getCartSnapshot`, `subscribeToCart`, `buildWhatsAppOrderMessage`) stay in `lib/cart.ts` — server-safe.
- Anything using a React hook (`useCart`, built on `useSyncExternalStore`) lives in `lib/useCart.ts` with `"use client"` at the top. **Never add a `useState`/`useEffect`/`useSyncExternalStore` import to `lib/cart.ts`** — it breaks every Server Component that imports it (`ProductCard` → `ProductGrid` → `app/page.tsx`), a mistake already made and fixed once in this project.

## Template (client component needing live state)

```tsx
"use client"

import { useCart } from "@/lib/cart-hook-or-wherever"

export function Example() {
  const lines = useCart()
  // ...
}
```

## Template (server-renderable component)

```tsx
import { formatEGP } from "@/lib/cart"
import type { ProductListItem } from "@/lib/types"

export function Example({ product }: { product: ProductListItem }) {
  return <p>{formatEGP(product.min_price)}</p>
}
```

## `dangerouslySetInnerHTML`

`ProductPurchasePanel` renders `product.description_html` this way — that HTML comes from our own Django DB (seeded from Shopify's original product copy via `import_products`), not arbitrary user/API input, so this is an accepted, deliberate exception, not a pattern to spread elsewhere without the same trust justification.

## Checklist

- [ ] No `dir="rtl"`, no navy/gold colors
- [ ] Prices formatted via `formatEGP`, never inline `toFixed`/string concatenation
- [ ] If it needs live cart state, hook comes from the client-only cart hook module, not `lib/cart.ts` directly
- [ ] TypeScript props match the actual DRF serializer fields in `lib/types.ts` — don't invent fields Django doesn't return
