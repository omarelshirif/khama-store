import type { CartLine } from "./types"

const STORAGE_KEY = "khama_cart"

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

let cachedRaw: string | null | undefined
let cachedLines: CartLine[] = []

/** Cached snapshot for useSyncExternalStore (see lib/useCart.ts) — must return a stable reference until data changes. */
export function getCartSnapshot(): CartLine[] {
  if (typeof window === "undefined") return cachedLines
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    try {
      cachedLines = raw ? (JSON.parse(raw) as CartLine[]) : []
    } catch {
      cachedLines = []
    }
  }
  return cachedLines
}

export function subscribeToCart(callback: () => void) {
  window.addEventListener("khama-cart-updated", callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener("khama-cart-updated", callback)
    window.removeEventListener("storage", callback)
  }
}

export function writeCart(lines: CartLine[]) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  window.dispatchEvent(new Event("khama-cart-updated"))
}

function sameLine(a: CartLine, b: Pick<CartLine, "handle" | "color" | "size">) {
  return a.handle === b.handle && a.color === b.color && a.size === b.size
}

export function addToCart(line: CartLine) {
  const lines = readCart()
  const existing = lines.find((l) => sameLine(l, line))
  if (existing) {
    existing.quantity += line.quantity
  } else {
    lines.push(line)
  }
  writeCart(lines)
}

export function removeFromCart(target: Pick<CartLine, "handle" | "color" | "size">) {
  writeCart(readCart().filter((l) => !sameLine(l, target)))
}

export function updateQuantity(target: Pick<CartLine, "handle" | "color" | "size">, quantity: number) {
  const lines = readCart()
  const line = lines.find((l) => sameLine(l, target))
  if (line) {
    line.quantity = Math.max(1, quantity)
  }
  writeCart(lines)
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + Number(l.price) * l.quantity, 0)
}

export function formatEGP(amount: number | string): string {
  const n = Number(amount)
  return `LE ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function buildWhatsAppOrderMessage(lines: CartLine[], whatsappNumber: string): string {
  const items = lines
    .map((l) => `- ${l.title} (${l.color}${l.color && l.size ? " / " : ""}${l.size}) x${l.quantity} — ${formatEGP(Number(l.price) * l.quantity)}`)
    .join("\n")
  const total = formatEGP(cartTotal(lines))
  const text = `Hi KHAMA! I'd like to order:\n${items}\n\nTotal: ${total}`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
}
