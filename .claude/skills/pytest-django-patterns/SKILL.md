---
name: pytest-django-patterns
description: Testing patterns for the KHAMA storefront's `catalog` app. pytest-django is NOT installed — tests use Django's built-in `manage.py test` / `TestCase` / DRF's `APIClient`. Use when writing or extending tests in this project.
---

# Testing Patterns (KHAMA storefront)

## Current reality

`backend/requirements.txt` has no `pytest`/`pytest-django`. Tests live in `catalog/tests.py` and run via:

```bash
venv/Scripts/python.exe manage.py test catalog
venv/Scripts/python.exe manage.py test catalog.tests.ProductModelTests
```

Every test runs in `TestCase`'s auto-rollback transaction — no manual cleanup needed.

## What's already covered (don't duplicate, extend)

`catalog/tests.py` has four groups:

- `ProductModelTests` — `__str__`, `min_price`, `is_on_sale`, `colors`/`sizes` dedup.
- `ImportProductsCommandTests` — the bundled fixture (`catalog/fixtures/khama_products_raw.json`) imports to exactly 9 products/18 variants, **is idempotent** (re-running doesn't duplicate — this is the one that would catch a regression in the `update_or_create` logic), and prices land as `Decimal` not `str`.
- `ProductApiTests` — list/detail endpoints, 404 on an unknown handle.
- `ContactMessageApiTests` — valid POST creates a row, invalid email 400s.

## Patterns to follow for new tests

```python
from decimal import Decimal
from django.test import TestCase
from rest_framework.test import APIClient
from catalog.models import Product, ProductVariant

class SomeNewTests(TestCase):
    def setUp(self):
        self.product = Product.objects.create(title="X", handle="x-test")
        ProductVariant.objects.create(product=self.product, price=Decimal("100.00"))
```

- Always use a `-test` suffixed handle for ad-hoc products created in a test's `setUp`, so a stray leftover row is obviously test data if a test ever fails to roll back.
- Prices in tests are always `Decimal("...")`, never bare floats/ints/strings — this is the exact bug class `django-models` warns about.
- API tests use `rest_framework.test.APIClient`, not Django's raw test client, so response bodies come back as parsed `response.data`.

## What to test when touching things

- **Models**: any new computed property (like `min_price`) — test both the "has data" and "empty" cases.
- **`import_products`**: any change to `_pick_option` or the download logic needs a fixture-driven test, not a live hit to Shopify's CDN — tests run offline against `catalog/fixtures/khama_products_raw.json`.
- **API**: new serializer fields need a round-trip assertion (`response.data["field"] == expected`), not just a 200 status check.

## Common pitfalls

- Don't assume `pytest` fixtures/markers work here — they don't, this project hasn't adopted pytest-django.
- Don't test Django/DRF internals — test this project's logic (`import_products`, model properties, serializer shape).

## Integration

- **django-models**: what the model layer guarantees (numeric prices, `.with_related()`).
- **systematic-debugging**: when a test fails, reproduce with the exact fixture data rather than hand-crafted data that might not match real Shopify option ordering.
