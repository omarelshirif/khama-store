---
name: django-models
description: Django model design patterns for the `catalog` app (Product, ProductVariant, ProductImage, ContactMessage) in the KHAMA storefront rebuild — fat models, real numeric pricing, and where the Shopify-import logic lives. Use when designing models, writing queries, or touching the ORM in this project.
---

# Django Model Patterns (KHAMA storefront)

## Core philosophy: fat models, thin views

Business logic belongs in models (`catalog/models.py`) and the import command (`catalog/management/commands/import_products.py`), not in DRF views or serializers. Views orchestrate; models compute.

## This app's models

- `Product` — `handle` (unique slug, matches the original Shopify handle), `description_html`, `vendor`, `tags` (comma-separated string, exposed as `tag_list` property). Custom `ProductQuerySet` via `objects = ProductQuerySet.as_manager()` — use `.with_related()` (prefetches `images`+`variants`) in any view/command that touches multiple products, to avoid N+1.
- `ProductVariant` — FK to `Product`. `color`/`size`/`fabric` are free-text (mirrors Shopify's option1/2/3 — not every product uses all three, some have no `fabric`).
- `ProductImage` — FK to `Product`, real `ImageField` under `media/products/<handle>/`, downloaded from Shopify's CDN by the import command. Never hot-link the original `cdn.shopify.com` URLs — the whole point of this rebuild is an independent copy.
- `ContactMessage` — flat form-submission record (`name`, `email`, `phone`, `comment`). No relation to `Product`.

## Lesson carried over from a prior project — read before adding a price field

A sibling project's `django-models` skill flags a real production bug: a price field built as `CharField` instead of numeric, which silently broke `.filter()`/`.order_by()` (string comparison, not numeric). **This project starts correctly**: `ProductVariant.price` / `compare_at_price` are `DecimalField(max_digits=10, decimal_places=2)`. Keep it that way — if a future field needs a price-like value, make it a `DecimalField`, never a display-formatted string.

## Query optimization

- `Product.objects.with_related()` for anything that lists multiple products (avoids N+1 on `.images`/`.variants`).
- `Product.min_price` / `Product.main_image` / `Product.colors` / `Product.sizes` / `Product.is_on_sale` are Python-level properties over already-prefetched relations — call them only after `.with_related()`, not in a loop over an unprefetched queryset.
- Use `.exists()` / `.count()` over `if queryset:` / `len(queryset)`.

## The Shopify import has ONE canonical home

`catalog/management/commands/import_products.py` is the only place that parses Shopify's `products.json` shape (`variant.option1/2/3` mapped to color/size/fabric via `_pick_option`, using each product's own `options` array — **don't assume option position**, KHAMA's real data has inconsistent option ordering across products, e.g. some list Color first, others Size first). It's `update_or_create`-based on `handle` and safe to re-run (verified idempotent in `catalog/tests.py::ImportProductsCommandTests`). If new product data needs importing, extend this command — don't write a second one-off script that duplicates the option-parsing logic.

## Anti-patterns to avoid

- A second copy of Shopify-option parsing outside `import_products.py`.
- Looping over `Product.objects.all()` and touching `.images`/`.variants` without `.with_related()`.
- Any new price-like field as `CharField`.

## Integration

- **pytest-django-patterns**: model/queryset tests via `manage.py test`.
- **web/new-api**: the DRF serializers in `catalog/api/serializers.py` expose these models' computed properties (`min_price`, `main_image`, etc.) — keep serializer fields aligned with actual model properties, don't invent parallel computed fields in the frontend.
