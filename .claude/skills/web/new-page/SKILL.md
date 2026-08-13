---
name: new-page
description: Create a new Next.js App Router page for the KHAMA storefront frontend. English/LTR. Do NOT add a root-level loading.tsx — see the warning below, it's a confirmed dev-mode breakage in this project, not a style preference.
user-invocable: true
argument-hint: [route path, e.g., "products/[handle]" or "policies/[slug]"]
allowed-tools: Write, Read, Glob
---

Create a page following App Router conventions for this project's flat route structure under `frontend/app/`.

## ⚠️ Do not add `app/loading.tsx` (or any root-adjacent loading.tsx wrapping the whole tree)

This was tried during the initial build and **confirmed to break client-side hydration on every page** in this environment (Next.js 16.3.0 + Turbopack, dev mode): the streamed RSC payload for the real page content got stuck inside a `hidden` `<div id="S:...">`, never swapped into place, so buttons/forms rendered but were completely dead (no React fiber attached, clicks did nothing). Confirmed by A/B testing: removing `app/loading.tsx` immediately fixed hydration on both `/` and `/products/[handle]`. If Next.js's Turbopack dev streaming is fixed upstream in a future version, this restriction can be revisited — but don't reintroduce a root loading.tsx without re-verifying hydration works (open a fresh tab, run a click test, check `__reactFiber` is attached — see the verification steps used when this was diagnosed).

`error.tsx` and `not-found.tsx` do **not** have this problem (only `loading.tsx`'s implicit Suspense wrapping does) — those are safe and already in place at `app/error.tsx` / `app/not-found.tsx`.

If a specific page truly needs a loading indicator, prefer an inline conditional render inside a Client Component (like `ContactForm`'s `status === "submitting"` state) over a route-level `loading.tsx`.

## Existing route shape (reference)

```
app/page.tsx                    home
app/collections/all/page.tsx    product grid
app/products/[handle]/page.tsx  product detail (uses notFound() for unknown handles)
app/pages/about-us/page.tsx
app/pages/contact/page.tsx
app/cart/page.tsx               client-only, no server fetch
app/policies/[slug]/page.tsx    generateStaticParams from lib/policies.ts
app/api/**/route.ts             proxy handlers, see web/new-api
```

## Template (server page fetching from Django)

```tsx
import { Metadata } from "next"

import { fetchProducts } from "@/lib/api"

export const metadata: Metadata = {
  title: "Something – KHAMA",
}

export default async function SomePage() {
  const data = await fetchProducts()
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* content */}
    </main>
  )
}
```

## Template (dynamic route with 404)

```tsx
import { notFound } from "next/navigation"
import { fetchProduct } from "@/lib/api"

interface PageProps {
  params: Promise<{ handle: string }>
}

export default async function Page({ params }: PageProps) {
  const { handle } = await params
  const item = await fetchProduct(handle)
  if (!item) notFound()
  return <main>{/* ... */}</main>
}
```

## Checklist

- [ ] No new `loading.tsx` added anywhere in the tree (see warning above)
- [ ] `lang="en"`, no `dir="rtl"` (inherited from root `app/layout.tsx`)
- [ ] Data fetching goes through `lib/api.ts` (which hits Django directly server-side) for pages, or through `app/api/*` route handlers for client-side calls (like `ContactForm`'s `fetch("/api/contact")`) — don't call Django directly from a Client Component
- [ ] `notFound()` used for missing dynamic-route data, not a manually rendered "not found" div
- [ ] Metadata title follows the `"<Page> – KHAMA"` / `"<Page> | KHAMA"` pattern already used (matches the real site's title casing per page)
