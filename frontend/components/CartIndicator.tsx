"use client"

import { useCart } from "@/lib/useCart"

export function CartIndicator() {
  const lines = useCart()
  const count = lines.reduce((sum, l) => sum + l.quantity, 0)

  if (count === 0) return null

  return <span className="ml-1 align-super text-xs">({count})</span>
}
