from decimal import Decimal
from pathlib import Path

from django.test import TestCase
from rest_framework.test import APIClient

from catalog.management.commands.import_products import DEFAULT_FIXTURE
from catalog.models import ContactMessage, Product, ProductVariant


class ProductModelTests(TestCase):
    def setUp(self):
        self.product = Product.objects.create(title="AURA SET", handle="aura-set-test")
        ProductVariant.objects.create(
            product=self.product,
            color="Brown",
            size="S-M",
            price=Decimal("1760.00"),
            compare_at_price=Decimal("2200.00"),
        )
        ProductVariant.objects.create(
            product=self.product,
            color="Brown",
            size="L-XL",
            price=Decimal("1760.00"),
            compare_at_price=Decimal("2200.00"),
        )

    def test_str_returns_title(self):
        self.assertEqual(str(self.product), "AURA SET")

    def test_min_price(self):
        self.assertEqual(self.product.min_price, Decimal("1760.00"))

    def test_is_on_sale(self):
        self.assertTrue(self.product.is_on_sale)

    def test_colors_and_sizes_deduplicated(self):
        self.assertEqual(self.product.colors, ["Brown"])
        self.assertEqual(self.product.sizes, ["S-M", "L-XL"])

    def test_not_on_sale_without_compare_at_price(self):
        product = Product.objects.create(title="Plain Tee", handle="plain-tee")
        ProductVariant.objects.create(product=product, price=Decimal("300.00"))
        self.assertFalse(product.is_on_sale)


class ImportProductsCommandTests(TestCase):
    def test_fixture_exists(self):
        self.assertTrue(Path(DEFAULT_FIXTURE).exists())

    def test_import_creates_nine_products(self):
        from django.core.management import call_command

        call_command("import_products", str(DEFAULT_FIXTURE), "--skip-images")
        self.assertEqual(Product.objects.count(), 9)
        self.assertEqual(ProductVariant.objects.count(), 18)

    def test_import_is_idempotent(self):
        from django.core.management import call_command

        call_command("import_products", str(DEFAULT_FIXTURE), "--skip-images")
        first_count = Product.objects.count()
        call_command("import_products", str(DEFAULT_FIXTURE), "--skip-images")
        self.assertEqual(Product.objects.count(), first_count)

    def test_import_sets_numeric_decimal_prices(self):
        from django.core.management import call_command

        call_command("import_products", str(DEFAULT_FIXTURE), "--skip-images")
        variant = ProductVariant.objects.first()
        self.assertIsInstance(variant.price, Decimal)


class ProductApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.product = Product.objects.create(title="SERA TOP", handle="sera-top-test")
        ProductVariant.objects.create(
            product=self.product, color="Latte", size="XS", price=Decimal("500.00")
        )

    def test_list_endpoint_returns_product(self):
        response = self.client.get("/api/products/")
        self.assertEqual(response.status_code, 200)
        handles = [p["handle"] for p in response.data["results"]]
        self.assertIn("sera-top-test", handles)

    def test_detail_endpoint_returns_variants(self):
        response = self.client.get("/api/products/sera-top-test/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["variants"]), 1)
        self.assertEqual(response.data["variants"][0]["price"], "500.00")

    def test_detail_endpoint_404_for_unknown_handle(self):
        response = self.client.get("/api/products/does-not-exist/")
        self.assertEqual(response.status_code, 404)


class ContactMessageApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_contact_post_creates_message(self):
        response = self.client.post(
            "/api/contact/",
            {"name": "Sara", "email": "sara@example.com", "phone": "0100", "comment": "Hi"},
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().email, "sara@example.com")

    def test_contact_post_requires_valid_email(self):
        response = self.client.post("/api/contact/", {"email": "not-an-email"})
        self.assertEqual(response.status_code, 400)
