"use client"

import { useSyncExternalStore } from "react"

import { getCartSnapshot, subscribeToCart } from "./cart"
import type { CartLine } from "./types"

const EMPTY_CART: CartLine[] = []

function getServerSnapshot(): CartLine[] {
  return EMPTY_CART
}

/** Live cart state that re-renders on any add/remove/update, in this tab or another. */
export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribeToCart, getCartSnapshot, getServerSnapshot)
}
