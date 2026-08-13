---
name: new-api
description: Create a new Next.js Route Handler that proxies to the Django REST API for the KHAMA storefront frontend (frontend/app/api/). Public storefront — no auth/cookie forwarding needed in phase 1.
user-invocable: true
argument-hint: [route path, e.g., "products" or "products/[handle]"]
allowed-tools: Write, Read, Glob
---

Create a Next.js Route Handler that proxies to Django's `/api/` endpoints. This project has no user accounts or staff auth in phase 1 — every route is public, so skip any cookie/Bearer-token logic (that pattern belongs to a different, staff-gated project; don't copy it here).

## Arguments
Route path: $ARGUMENTS

## Existing routes (reference, don't duplicate)

- `frontend/app/api/products/route.ts` — GET, proxies `${DJANGO_API_URL}/api/products/`
- `frontend/app/api/products/[handle]/route.ts` — GET, proxies `${DJANGO_API_URL}/api/products/<handle>/`, translates Django's 404 through
- `frontend/app/api/contact/route.ts` — POST, Zod-validates (`email` required + valid, everything else optional) before forwarding to `${DJANGO_API_URL}/api/contact/`

## Process

1. Confirm the target Django endpoint exists in `backend/catalog/api/urls.py` — this project's DRF API is intentionally small (products list/detail, contact create); don't invent a Next.js proxy for an endpoint Django doesn't have.
2. `DJANGO_API_URL` always comes from `process.env.DJANGO_API_URL` (set in `frontend/.env.local`, default `http://127.0.0.1:8000`) — never hardcode the host.
3. For a **list/collection** GET, pass through with `next: { revalidate: 60 }` (matches the existing routes — Django data doesn't change every second in dev).
4. For a **detail** GET, translate Django's 404 into a clean `{ error: ... }` 404 — don't let a Django 404 body leak through unmodified.
5. For a **POST** (like contact), Zod-validate first and return 400 before ever hitting Django on bad input.

## Template (list)

```ts
import { NextResponse } from "next/server"

const DJANGO_API_URL = process.env.DJANGO_API_URL ?? "http://127.0.0.1:8000"

export async function GET() {
  const djangoRes = await fetch(`${DJANGO_API_URL}/api/<resource>/`, {
    next: { revalidate: 60 },
  })
  if (!djangoRes.ok) {
    return NextResponse.json({ error: "Could not load <resource>" }, { status: djangoRes.status })
  }
  return NextResponse.json(await djangoRes.json())
}
```

## Checklist

- [ ] Matches an actual `catalog/api/urls.py` route — no speculative endpoints
- [ ] Uses `process.env.DJANGO_API_URL`, never a hardcoded host
- [ ] POST routes Zod-validate before forwarding
- [ ] Django's status codes (400/404) pass through meaningfully, not collapsed to 500
- [ ] No auth/cookie logic added unless this project actually grows staff accounts (it doesn't yet)
