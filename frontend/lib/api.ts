import type { Paginated, ProductDetail, ProductListItem } from "./types"

const DJANGO_API_URL = process.env.DJANGO_API_URL ?? "http://127.0.0.1:8000"

export async function fetchProducts(): Promise<ProductListItem[]> {
  const res = await fetch(`${DJANGO_API_URL}/api/products/`, {
    next: { revalidate: 60 },
  })
  if (!res.ok) {
    throw new Error(`Failed to load products (${res.status})`)
  }
  const data: Paginated<ProductListItem> = await res.json()
  return data.results
}

export async function fetchProduct(handle: string): Promise<ProductDetail | null> {
  const res = await fetch(`${DJANGO_API_URL}/api/products/${handle}/`, {
    next: { revalidate: 60 },
  })
  if (res.status === 404) {
    return null
  }
  if (!res.ok) {
    throw new Error(`Failed to load product ${handle} (${res.status})`)
  }
  return res.json()
}
