import { Metadata } from "next"
import { notFound } from "next/navigation"

import { ImageGallery } from "@/components/ImageGallery"
import { ProductPurchasePanel } from "@/components/ProductPurchasePanel"
import { fetchProduct } from "@/lib/api"

interface PageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await fetchProduct(handle)
  return {
    title: product ? `${product.title} — KHAMA` : "Product — KHAMA",
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params
  const product = await fetchProduct(handle)

  if (!product) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 sm:grid-cols-2">
        <ImageGallery images={product.images} alt={product.title} />
        <ProductPurchasePanel product={product} />
      </div>
    </main>
  )
}
