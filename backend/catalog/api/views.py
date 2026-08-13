from rest_framework import generics

from catalog.models import Product
from catalog.api.serializers import (
    ContactMessageSerializer,
    ProductDetailSerializer,
    ProductListSerializer,
)


class ProductListView(generics.ListAPIView):
    queryset = Product.objects.with_related()
    serializer_class = ProductListSerializer


class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.with_related()
    serializer_class = ProductDetailSerializer
    lookup_field = "handle"


class ContactMessageCreateView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer
