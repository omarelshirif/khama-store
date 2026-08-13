import { Metadata } from "next"

import { ContactForm } from "@/components/ContactForm"

export const metadata: Metadata = {
  title: "Contact – KHAMA",
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="mb-2 text-2xl font-medium">Contact</h1>
      <p className="mb-10 text-black/60">
        We&apos;d love to hear from you. Whether you have a question about sizing, an order, or
        just want to say hello — we&apos;re here.
      </p>

      <div className="grid gap-12 sm:grid-cols-2">
        <div className="space-y-8 text-sm">
          <div>
            <p className="font-medium uppercase tracking-wide">📧 Email</p>
            <a href="mailto:khamastore26@gmail.com" className="mt-1 block text-black/70 hover:opacity-60">
              khamastore26@gmail.com
            </a>
            <p className="mt-1 text-black/50">We typically respond within 24 hours.</p>
          </div>
          <div>
            <p className="font-medium uppercase tracking-wide">💬 WhatsApp</p>
            <a
              href="https://wa.me/201037812345"
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-black/70 hover:opacity-60"
            >
              +20 103 781 2345
            </a>
            <p className="mt-1 text-black/50">Chat with us directly for quick support.</p>
          </div>
          <div>
            <p className="font-medium uppercase tracking-wide">📍 Based in</p>
            <p className="mt-1 text-black/70">Cairo, Egypt</p>
          </div>
          <div>
            <p className="font-medium uppercase tracking-wide">🕐 Response hours</p>
            <p className="mt-1 text-black/70">Saturday – Thursday, 10:00 AM – 10:00 PM (Cairo Time)</p>
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  )
}
