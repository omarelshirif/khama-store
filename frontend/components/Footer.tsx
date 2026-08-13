import Link from "next/link"

const POLICY_LINKS: { slug: string; label: string }[] = [
  { slug: "privacy-policy", label: "Privacy policy" },
  { slug: "refund-policy", label: "Refund policy" },
  { slug: "terms-of-service", label: "Terms of service" },
  { slug: "shipping-policy", label: "Shipping policy" },
  { slug: "legal-notice", label: "Legal notice" },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6 py-12 text-xs text-black/70">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {POLICY_LINKS.map((link) => (
            <Link key={link.slug} href={`/policies/${link.slug}`} className="hover:opacity-60">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} KHAMA</p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/khamastore26"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/201037812345"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
