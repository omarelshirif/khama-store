from rest_framework import serializers

from catalog.models import ContactMessage, Product, ProductImage, ProductVariant


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image", "position"]


class ProductVariantSerializer(serializers.ModelSerializer):
    is_on_sale = serializers.BooleanField(read_only=True)

    class Meta:
        model = ProductVariant
        fields = [
            "id",
            "color",
            "size",
            "fabric",
            "price",
            "compare_at_price",
            "is_on_sale",
            "available",
        ]


class ProductListSerializer(serializers.ModelSerializer):
    main_image = ProductImageSerializer(read_only=True)
    min_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    min_compare_at_price = serializers.DecimalField(
        max_digits=10, decimal_places=2, read_only=True, allow_null=True
    )
    is_on_sale = serializers.BooleanField(read_only=True)

    class Meta:
        model = Product
        fields = [
            "id",
            "title",
            "handle",
            "main_image",
            "min_price",
            "min_compare_at_price",
            "is_on_sale",
        ]


class ProductDetailSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    colors = serializers.ListField(child=serializers.CharField(), read_only=True)
    sizes = serializers.ListField(child=serializers.CharField(), read_only=True)
    tag_list = serializers.ListField(child=serializers.CharField(), read_only=True)

    class Meta:
        model = Product
        fields = [
            "id",
            "title",
            "handle",
            "description_html",
            "vendor",
            "tag_list",
            "images",
            "variants",
            "colors",
            "sizes",
        ]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "phone", "comment", "created_at"]
        read_only_fields = ["id", "created_at"]
