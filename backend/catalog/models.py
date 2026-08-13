from django.db import models


class ProductQuerySet(models.QuerySet):
    def with_related(self):
        return self.prefetch_related("images", "variants")

    def on_sale(self):
        return self.filter(variants__compare_at_price__gt=models.F("variants__price")).distinct()


class Product(models.Model):
    title = models.CharField(max_length=255)
    handle = models.SlugField(max_length=255, unique=True)
    description_html = models.TextField(blank=True)
    vendor = models.CharField(max_length=100, default="KHAMA")
    tags = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = ProductQuerySet.as_manager()

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title

    @property
    def tag_list(self):
        return [t.strip() for t in self.tags.split(",") if t.strip()]

    @property
    def min_price(self):
        return min((v.price for v in self.variants.all()), default=None)

    @property
    def min_compare_at_price(self):
        return min(
            (v.compare_at_price for v in self.variants.all() if v.compare_at_price),
            default=None,
        )

    @property
    def is_on_sale(self):
        return any(v.is_on_sale for v in self.variants.all())

    @property
    def main_image(self):
        return self.images.first()

    @property
    def colors(self):
        seen = []
        for v in self.variants.all():
            if v.color and v.color not in seen:
                seen.append(v.color)
        return seen

    @property
    def sizes(self):
        seen = []
        for v in self.variants.all():
            if v.size and v.size not in seen:
                seen.append(v.size)
        return seen


class ProductVariant(models.Model):
    product = models.ForeignKey(Product, related_name="variants", on_delete=models.CASCADE)
    color = models.CharField(max_length=100, blank=True)
    size = models.CharField(max_length=50, blank=True)
    fabric = models.CharField(max_length=100, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    compare_at_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    available = models.BooleanField(default=True)
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["position", "id"]

    def __str__(self):
        parts = [p for p in (self.color, self.size, self.fabric) if p]
        return f"{self.product.title} ({' / '.join(parts)})" if parts else self.product.title

    @property
    def is_on_sale(self):
        return bool(self.compare_at_price and self.compare_at_price > self.price)


def product_image_upload_to(instance, filename):
    return f"products/{instance.product.handle}/{filename}"


class ProductImage(models.Model):
    product = models.ForeignKey(Product, related_name="images", on_delete=models.CASCADE)
    image = models.ImageField(upload_to=product_image_upload_to)
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["position", "id"]

    def __str__(self):
        return f"{self.product.title} image #{self.position}"


class ContactMessage(models.Model):
    name = models.CharField(max_length=150, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.email} ({self.created_at:%Y-%m-%d})"
