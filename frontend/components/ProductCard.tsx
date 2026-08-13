import Image from "next/image"
import Link from "next/link"

import { formatEGP } from "@/lib/cart"
import type { ProductListItem } from "@/lib/types"

export function ProductCard({ product }: { product: ProductListItem }) {
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-100">
        {product.main_image ? (
          <Image
            src={product.main_image.image}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mt-3 space-y-1">
        {product.is_on_sale && <p className="text-[13px] text-black/80">Sale</p>}
        <h3 className="text-base">{product.title}</h3>
        <p className="text-sm">
          {product.is_on_sale && product.min_compare_at_price && (
            <span className="mr-2 text-black/40 line-through">
              {formatEGP(product.min_compare_at_price)}
            </span>
          )}
          <span>{formatEGP(product.min_price)}</span>
        </p>
      </div>
    </Link>
  )
}
