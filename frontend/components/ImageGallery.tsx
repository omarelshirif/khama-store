"use client"

import Image from "next/image"
import { useState } from "react"

import type { ProductImage } from "@/lib/types"

export function ImageGallery({ images, alt }: { images: ProductImage[]; alt: string }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = images[activeIndex] ?? images[0]

  if (!active) {
    return <div className="aspect-[2/3] w-full bg-neutral-100" />
  }

  return (
    <div className="grid grid-cols-[64px_1fr] gap-3 sm:grid-cols-[80px_1fr]">
      <div className="flex flex-col gap-2">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`relative aspect-[2/3] w-full overflow-hidden border ${
              index === activeIndex ? "border-black" : "border-transparent"
            }`}
            aria-label={`Show image ${index + 1}`}
          >
            <Image src={image.image} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={active.image}
          alt={alt}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}
