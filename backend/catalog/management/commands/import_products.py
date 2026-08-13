import json
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlparse

import requests
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand, CommandError

from catalog.models import Product, ProductImage, ProductVariant

DEFAULT_FIXTURE = Path(__file__).resolve().parents[2] / "fixtures" / "khama_products_raw.json"


class Command(BaseCommand):
    help = "Import KHAMA products from a Shopify products.json-shaped fixture, downloading real images."

    def add_arguments(self, parser):
        parser.add_argument(
            "fixture_path",
            nargs="?",
            default=str(DEFAULT_FIXTURE),
            help="Path to a Shopify products.json file (defaults to the bundled fixture).",
        )
        parser.add_argument(
            "--skip-images",
            action="store_true",
            help="Skip downloading product images (faster re-imports of text data only).",
        )

    def handle(self, fixture_path, skip_images, **options):
        path = Path(fixture_path)
        if not path.exists():
            raise CommandError(f"Fixture not found: {path}")

        data = json.loads(path.read_text(encoding="utf-8"))
        products = data["products"]

        created, updated = 0, 0
        for raw in products:
            product, was_created = self._import_product(raw, skip_images=skip_images)
            if was_created:
                created += 1
            else:
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Imported {len(products)} products ({created} created, {updated} updated)."
            )
        )

    def _import_product(self, raw, skip_images):
        product, was_created = Product.objects.update_or_create(
            handle=raw["handle"],
            defaults={
                "title": raw["title"],
                "description_html": raw.get("body_html") or "",
                "vendor": raw.get("vendor") or "KHAMA",
                "tags": ", ".join(raw.get("tags") or []),
            },
        )

        product.variants.all().delete()
        for position, v in enumerate(raw.get("variants") or []):
            ProductVariant.objects.create(
                product=product,
                color=self._pick_option(raw, v, "Color"),
                size=self._pick_option(raw, v, "Size"),
                fabric=self._pick_option(raw, v, "Fabric"),
                price=Decimal(v["price"]),
                compare_at_price=Decimal(v["compare_at_price"]) if v.get("compare_at_price") else None,
                available=bool(v.get("available", True)),
                position=position,
            )

        if not skip_images:
            existing = product.images.count()
            if existing != len(raw.get("images") or []):
                product.images.all().delete()
                for position, img in enumerate(raw.get("images") or []):
                    self._import_image(product, img["src"], position)

        return product, was_created

    @staticmethod
    def _pick_option(raw, variant, option_name):
        options = raw.get("options") or []
        for idx, opt in enumerate(options, start=1):
            if opt["name"].lower() == option_name.lower():
                return variant.get(f"option{idx}") or ""
        return ""

    def _import_image(self, product, url, position):
        try:
            resp = requests.get(url, timeout=20)
            resp.raise_for_status()
        except requests.RequestException as exc:
            self.stderr.write(self.style.WARNING(f"Could not download {url}: {exc}"))
            return

        filename = Path(urlparse(url).path).name or f"image-{position}.jpg"
        image = ProductImage(product=product, position=position)
        image.image.save(filename, ContentFile(resp.content), save=True)
