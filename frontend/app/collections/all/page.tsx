import { Metadata } from "next"

import { ProductGrid } from "@/components/ProductGrid"
import { fetchProducts } from "@/lib/api"

export const metadata: Metadata = {
  title: "Products – KHAMA",
}

export default async function AllProductsPage() {
  const products = await fetchProducts()

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Products</h1>
      <p className="mb-10 text-sm text-black/60">{products.length} items</p>
      <ProductGrid products={products} />
    </main>
  )
}
