import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const DJANGO_API_URL = process.env.DJANGO_API_URL ?? "http://127.0.0.1:8000"

const contactSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  comment: z.string().optional(),
})

export async function POST(request: NextRequest) {
  const parsed = contactSchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid data", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const djangoRes = await fetch(`${DJANGO_API_URL}/api/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data),
  })

  return NextResponse.json(await djangoRes.json(), { status: djangoRes.status })
}
