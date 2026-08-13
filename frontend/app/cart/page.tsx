import { Metadata } from "next"

import { CartView } from "@/components/CartView"

export const metadata: Metadata = {
  title: "Cart – KHAMA",
}

export default function CartPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-10 text-2xl font-medium">Your Cart</h1>
      <CartView />
    </main>
  )
}
