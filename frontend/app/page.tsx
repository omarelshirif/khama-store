import Image from "next/image"
import Link from "next/link"

import { ProductGrid } from "@/components/ProductGrid"
import { fetchProducts } from "@/lib/api"

export default async function HomePage() {
  const products = await fetchProducts()

  return (
    <main>
      <section className="relative flex h-[320px] items-end justify-center overflow-hidden sm:h-[420px] md:h-[520px]">
        <Image
          src="/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <Link
          href="/collections/all"
          className="relative mb-10 inline-block rounded-[14px] bg-white px-6 py-4 text-base text-black shadow-sm hover:bg-white/90"
        >
          Shop now
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold sm:text-[48px]">Our Products</h2>
        <ProductGrid products={products} />
      </section>
    </main>
  )
}
