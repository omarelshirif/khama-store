import { NextResponse } from "next/server"

const DJANGO_API_URL = process.env.DJANGO_API_URL ?? "http://127.0.0.1:8000"

export async function GET() {
  const djangoRes = await fetch(`${DJANGO_API_URL}/api/products/`, {
    next: { revalidate: 60 },
  })
  if (!djangoRes.ok) {
    return NextResponse.json({ error: "Could not load products" }, { status: djangoRes.status })
  }
  return NextResponse.json(await djangoRes.json())
}
