from django.urls import path

from catalog.api.views import ContactMessageCreateView, ProductDetailView, ProductListView

urlpatterns = [
    path("products/", ProductListView.as_view(), name="product-list"),
    path("products/<slug:handle>/", ProductDetailView.as_view(), name="product-detail"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-create"),
]
