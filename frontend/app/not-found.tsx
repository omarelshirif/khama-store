import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-xl font-medium">Page not found</h2>
      <Link href="/" className="rounded-[14px] bg-black px-6 py-3 text-base text-white hover:bg-black/90">
        Back to home
      </Link>
    </div>
  )
}
