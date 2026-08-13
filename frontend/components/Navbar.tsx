import Image from "next/image"
import Link from "next/link"

import { CartIndicator } from "./CartIndicator"

export function Navbar() {
  return (
    <>
      <div className="bg-black py-2 text-center text-xs font-medium uppercase tracking-wide text-white">
        Premium quality, made for you 🔥
      </div>
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center" aria-label="KHAMA - Home">
            <Image src="/logo.png" alt="KHAMA" width={64} height={64} priority />
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-bold uppercase text-black/70 sm:flex">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <Link href="/collections/all" className="hover:text-black">
              Shop
            </Link>
            <Link href="/pages/contact" className="hover:text-black">
              Contact
            </Link>
            <Link href="/pages/about-us" className="hover:text-black">
              About Us
            </Link>
          </nav>
          <Link href="/cart" aria-label="Cart" className="text-sm font-bold uppercase text-black/70 hover:text-black">
            Cart<CartIndicator />
          </Link>
        </div>
      </header>
    </>
  )
}
