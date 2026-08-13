# KHAMA Store (Django + Next.js)

A self-hosted rebuild of the [khamaofficial.com](https://khamaofficial.com) Shopify storefront, visually
matching the original site with the same 9 real products (names, prices, descriptions, images, variants).

**Phase 1 scope**: look & feel only. No payment gateway or shipping-carrier integration yet — checkout
hands off to WhatsApp with a prefilled order message instead.

## Structure

- `backend/` — Django 6 + Django REST Framework. Product catalog, admin, public read-only API.
- `frontend/` — Next.js 16 (App Router) + Tailwind v4 + TypeScript. Consumes the Django API via Route Handler proxies.
- `.claude/skills/` — project-specific Claude Code skills (model conventions, testing patterns, page/component/API scaffolding, and two confirmed footguns worth reading before touching the frontend: the `lib/cart.ts` client/server split, and the root-`loading.tsx` hydration bug).

## Running locally

**Backend**
```bash
cd backend
venv/Scripts/python.exe manage.py migrate
venv/Scripts/python.exe manage.py import_products   # seeds the 9 real products + downloads their images
venv/Scripts/python.exe manage.py runserver 127.0.0.1:8000
```

**Frontend**
```bash
cd frontend
npm run dev
```

Then open http://localhost:3000.

## Tests

```bash
cd backend && venv/Scripts/python.exe manage.py test catalog
cd frontend && npx tsc --noEmit && npx eslint .
```

## Known limitation

Do not add a root-level `frontend/app/loading.tsx` — it breaks client-side hydration under Next.js 16.3.0 +
Turbopack in dev mode (confirmed by testing: removing it fixed interactivity on every page). See
`.claude/skills/web/new-page/SKILL.md` for details.
