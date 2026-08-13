"use client"

import Image from "next/image"
import Link from "next/link"

import { buildWhatsAppOrderMessage, cartTotal, formatEGP, removeFromCart, updateQuantity } from "@/lib/cart"
import { useCart } from "@/lib/useCart"

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201037812345"

export function CartView() {
  const lines = useCart()

  if (lines.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="mb-6 text-black/60">Your cart is empty.</p>
        <Link
          href="/collections/all"
          className="inline-block rounded-[14px] bg-black px-6 py-4 text-base text-white hover:bg-black/90"
        >
          Continue shopping
        </Link>
      </div>
    )
  }

  const total = cartTotal(lines)

  return (
    <div className="space-y-8">
      <ul className="divide-y divide-black/10">
        {lines.map((line) => (
          <li key={`${line.handle}-${line.color}-${line.size}`} className="flex gap-4 py-6">
            <div className="relative h-28 w-20 flex-shrink-0 overflow-hidden bg-neutral-100">
              {line.image && <Image src={line.image} alt={line.title} fill className="object-cover" />}
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="text-base">{line.title}</p>
                <p className="mt-1 text-xs text-black/60">
                  {[line.color, line.size].filter(Boolean).join(" / ")}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center rounded-[14px] border border-black">
                  <button
                    type="button"
                    className="px-2 py-1"
                    onClick={() => updateQuantity(line, line.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm">{line.quantity}</span>
                  <button
                    type="button"
                    className="px-2 py-1"
                    onClick={() => updateQuantity(line, line.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm">{formatEGP(Number(line.price) * line.quantity)}</p>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(line)}
                className="mt-1 self-start text-xs text-black/50 underline hover:text-black"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-black/10 pt-6">
        <span className="text-base">Total</span>
        <span className="text-lg font-bold">{formatEGP(total)}</span>
      </div>

      <a
        href={buildWhatsAppOrderMessage(lines, WHATSAPP_NUMBER)}
        target="_blank"
        rel="noreferrer"
        className="block w-full rounded-[14px] bg-black py-4 text-center text-base text-white hover:bg-black/90"
      >
        Order via WhatsApp
      </a>
      <p className="text-center text-xs text-black/50">
        No online payment yet — checkout confirms your order over WhatsApp.
      </p>
    </div>
  )
}
