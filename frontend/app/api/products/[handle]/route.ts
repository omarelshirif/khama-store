import { NextRequest, NextResponse } from "next/server"

const DJANGO_API_URL = process.env.DJANGO_API_URL ?? "http://127.0.0.1:8000"

interface RouteParams {
  params: Promise<{ handle: string }>
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { handle } = await params

  const djangoRes = await fetch(`${DJANGO_API_URL}/api/products/${handle}/`, {
    next: { revalidate: 60 },
  })
  if (djangoRes.status === 404) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 })
  }
  if (!djangoRes.ok) {
    return NextResponse.json({ error: "Could not load product" }, { status: djangoRes.status })
  }
  return NextResponse.json(await djangoRes.json())
}
