import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Us | KHAMA",
}

export default function AboutUsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 text-2xl font-medium">About Us</h1>
      <div className="space-y-6 text-black/80">
        <p>
          KHAMA is an Egyptian brand born in 2026 with a clear mission: to solve the real
          problems we face every day with what we wear.
        </p>

        <h2 className="pt-4 text-lg font-medium text-black">Our Fabrics</h2>
        <p>
          We believe your skin deserves better. That&apos;s why every KHAMA piece is crafted from
          natural fabrics — pure cotton and linen — chosen for their softness, breathability, and
          skin-friendly properties. Comfort isn&apos;t a luxury; it&apos;s a right.
        </p>

        <h2 className="pt-4 text-lg font-medium text-black">Our Prices</h2>
        <p>
          Quality shouldn&apos;t come at a cost that&apos;s out of reach. At KHAMA, we&apos;re
          committed to making premium, natural-fabric clothing accessible to everyone — without
          compromise.
        </p>

        <h2 className="pt-4 text-lg font-medium text-black">Our Design</h2>
        <p>
          We design for real life. Every piece is effortless to wear, thoughtfully comfortable,
          and crafted to celebrate femininity and elegance in the most natural way.
        </p>

        <h2 className="pt-4 text-lg font-medium text-black">Our Promise</h2>
        <p>
          KHAMA isn&apos;t just a brand — it&apos;s a companion. We&apos;re here with you in
          every moment, every season, every occasion.
        </p>

        <p className="pt-4 font-medium text-black">Welcome to KHAMA. Wear what feels right.</p>
      </div>

      <Link
        href="/collections/all"
        className="mt-10 inline-block rounded-[14px] bg-black px-6 py-4 text-base text-white hover:bg-black/90"
      >
        Shop the collection
      </Link>
    </main>
  )
}
