---
name: review
description: Review local code changes in the KHAMA storefront (Django backend + Next.js frontend) for correctness, security, and consistency with this project's established conventions.
user-invocable: true
allowed-tools: Read, Glob, Grep, Bash
---

Review the diff (or a specified file) against this project's actual, hard-won conventions — not generic best practices.

## Checklist specific to this repo

**Backend (`backend/catalog/`)**
- New price-like fields are `DecimalField`, never `CharField` (see `django-models` skill — this is the one bug class this project explicitly avoided).
- Any code touching `Product`/`ProductVariant`/`ProductImage` in bulk uses `.with_related()`, not a raw unprefetched queryset.
- Shopify-option parsing (`option1`/`option2`/`option3` → color/size/fabric) only happens in `import_products.py`'s `_pick_option`, using each product's own `options` array — not a hardcoded position assumption.
- New DRF endpoints have a matching test in `catalog/tests.py` (list/detail/POST as appropriate).

**Frontend (`frontend/`)**
- `lib/cart.ts` stays free of React imports — any hook goes in `lib/useCart.ts`. A React import creeping back into `lib/cart.ts` will break every Server Component that imports it (this happened once already).
- No `app/loading.tsx` (or any route-level `loading.tsx`) reintroduced — confirmed to break Turbopack dev hydration in this project (see `web/new-page` skill).
- Any `async` submit handler that uses `event.currentTarget` after an `await` captures it into a local variable first (`const formEl = event.currentTarget`) — `currentTarget` is null after a native event finishes dispatching. This was a real shipped bug in `ContactForm.tsx`, caught by manual click testing, not by lint/typecheck.
- Prices formatted via `formatEGP()`, not inline.
- No navy/gold colors, no `dir="rtl"` — this is a different brand/locale than other projects in this workspace.

## Process

1. `git diff` (or read the named file).
2. Walk the checklist above against the actual changed lines.
3. Run `npx tsc --noEmit` and `npx eslint .` in `frontend/` if frontend files changed.
4. Run `manage.py test catalog` if backend files changed.
5. Report findings by severity; don't flag style preferences that don't match an actual convention above.
