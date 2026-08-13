from django.contrib import admin

from .models import ContactMessage, Product, ProductImage, ProductVariant


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("title", "handle", "vendor", "min_price", "is_on_sale", "updated_at")
    search_fields = ("title", "handle", "tags")
    prepopulated_fields = {"handle": ("title",)}
    inlines = [ProductVariantInline, ProductImageInline]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("email", "name", "phone", "created_at")
    readonly_fields = ("created_at",)
