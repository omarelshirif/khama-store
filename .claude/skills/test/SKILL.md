---
name: test
description: Run the KHAMA storefront's test/verification suite — Django tests, and frontend type-check + lint (no frontend test runner is installed yet).
user-invocable: true
allowed-tools: Bash
---

Run this project's checks. There are two independent halves — run whichever side changed, both if unsure.

## Backend

```bash
cd backend
venv/Scripts/python.exe manage.py test catalog
```

Covers: model properties, `import_products` idempotency + numeric-price guarantee, API list/detail/404, contact POST validation. See `pytest-django-patterns` skill for what's covered and how to extend it.

## Frontend

No Jest/Vitest/Testing Library installed yet (unlike the `new-component` skill's generic template elsewhere, which assumes a test runner exists — this project doesn't have one; don't invent `ComponentName.test.tsx` files that can't actually run). Verification today is:

```bash
cd frontend
npx tsc --noEmit
npx eslint .
```

Both must be clean before considering frontend work done.

## Manual browser verification (when UI behavior changed, not just types)

Type-checking and linting catch syntax/type errors, not runtime behavior — this project has already had one bug (`ContactForm`'s stale `event.currentTarget`) that passed both cleanly. For anything touching interactivity (add-to-cart, forms, variant selection):

1. Start both dev servers (`manage.py runserver` in `backend/`, `npm run dev` in `frontend/`).
2. Open a **fresh** browser tab (not a reloaded stale one — Turbopack HMR state across forced reloads can mislead) and navigate to the changed page.
3. Actually click/submit, don't just confirm the page renders — check `localStorage.getItem('khama_cart')` after an add-to-cart, check the network tab for the real POST after a form submit, etc.

## If a page renders but nothing is clickable

Check `app/` for a stray `loading.tsx` first — see `web/new-page` skill. That exact symptom (content visible via page-text extraction, but zero React fiber attached, zero click response) is the confirmed root-loading.tsx hydration bug in this project, not a new issue to re-diagnose from scratch.
