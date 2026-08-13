import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getPolicy, POLICIES } from "@/lib/policies"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const policy = getPolicy(slug)
  return { title: policy ? `${policy.title} – KHAMA` : "Policy – KHAMA" }
}

export default async function PolicyPage({ params }: PageProps) {
  const { slug } = await params
  const policy = getPolicy(slug)

  if (!policy) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 text-2xl font-medium">{policy.title}</h1>
      <div className="space-y-4 text-black/80">
        {policy.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </main>
  )
}
