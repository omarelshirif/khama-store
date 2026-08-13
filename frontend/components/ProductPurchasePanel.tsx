"use client"

import { useMemo, useState } from "react"

import { addToCart, formatEGP } from "@/lib/cart"
import type { ProductDetail } from "@/lib/types"

export function ProductPurchasePanel({ product }: { product: ProductDetail }) {
  const [color, setColor] = useState(product.colors[0] ?? "")
  const [size, setSize] = useState(product.sizes[0] ?? "")
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const variant = useMemo(
    () =>
      product.variants.find(
        (v) => (v.color || "") === color && (v.size || "") === size
      ) ?? product.variants[0],
    [product.variants, color, size]
  )

  function handleAddToCart() {
    if (!variant) return
    addToCart({
      handle: product.handle,
      title: product.title,
      color: variant.color,
      size: variant.size,
      price: variant.price,
      image: product.images[0]?.image ?? null,
      quantity,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[32px] font-bold">{product.title}</h1>
        {variant && (
          <p className="mt-2 text-lg">
            {variant.is_on_sale && variant.compare_at_price && (
              <span className="mr-2 text-black/40 line-through">
                {formatEGP(variant.compare_at_price)}
              </span>
            )}
            <span>{formatEGP(variant.price)}</span>
          </p>
        )}
      </div>

      {product.colors.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-black/60">Color</p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`rounded-[14px] border px-4 py-2 text-sm ${
                  c === color
                    ? "border-black bg-black text-white"
                    : "border-[#e6e6e6] bg-white text-black hover:border-[#e6e6e6] hover:bg-[#f5f5f5]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-black/60">Size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-[14px] border px-4 py-2 text-sm ${
                  s === size
                    ? "border-black bg-black text-white"
                    : "border-[#e6e6e6] bg-white text-black hover:border-[#e6e6e6] hover:bg-[#f5f5f5]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <p className="text-sm text-black/60">Quantity</p>
        <div className="flex items-center rounded-[14px] border border-black">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-1.5"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-1.5"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!variant?.available}
        className="w-full rounded-[14px] bg-black py-4 text-base text-white hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {added ? "Added ✓" : variant?.available ? "Add to cart" : "Sold out"}
      </button>

      <div
        className="prose prose-sm max-w-none text-black/80"
        dangerouslySetInnerHTML={{ __html: product.description_html }}
      />
    </div>
  )
}
