"use client"

import { useEffect } from "react"

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-xl font-medium">Something went wrong</h2>
      <button onClick={reset} className="rounded-[14px] bg-black px-6 py-3 text-base text-white hover:bg-black/90">
        Try again
      </button>
    </div>
  )
}
