export interface Policy {
  slug: string
  title: string
  body: string[]
}

export const POLICIES: Policy[] = [
  {
    slug: "shipping-policy",
    title: "Shipping policy",
    body: [
      "Shipping Coverage: We ship to all governorates across Egypt via our trusted shipping partner, Bosta.",
      "Processing Time: All orders are processed and prepared within 24 hours before being handed over to the shipping carrier.",
      "Delivery Time: Orders are delivered within 3 to 5 business days from the date of shipment, depending on your location.",
      "Shipping Fees: Standard shipping fee is 100 EGP for all governorates. KHAMA occasionally offers free shipping promotions for our customers — stay tuned to our announcements for upcoming offers.",
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund policy",
    body: [
      "Returns and exchanges are accepted within a reasonable window of delivery, provided items are unworn, unwashed, and in their original condition with tags attached.",
      "To start a return or exchange, contact us at khamastore26@gmail.com or via WhatsApp with your order details.",
      "Refunds are processed to the original payment method once the returned item is received and inspected.",
      "This is placeholder policy text — replace with KHAMA's exact terms before going live.",
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    body: [
      "KHAMA collects only the information needed to process your order and respond to your inquiries — name, contact details, and shipping address.",
      "We do not sell or share your personal information with third parties except as required to fulfill and ship your order.",
      "Contact khamastore26@gmail.com with any questions about how your data is used.",
      "This is placeholder policy text — replace with KHAMA's exact terms before going live.",
    ],
  },
  {
    slug: "terms-of-service",
    title: "Terms of service",
    body: [
      "By placing an order with KHAMA, you agree to provide accurate contact and shipping information.",
      "Product prices are listed in Egyptian Pounds (EGP) and may change without prior notice.",
      "KHAMA reserves the right to cancel or refuse any order at its discretion.",
      "This is placeholder policy text — replace with KHAMA's exact terms before going live.",
    ],
  },
  {
    slug: "legal-notice",
    title: "Legal notice",
    body: [
      "KHAMA is an Egyptian brand based in Cairo, Egypt.",
      "For legal inquiries, contact khamastore26@gmail.com.",
      "This is placeholder policy text — replace with KHAMA's exact terms before going live.",
    ],
  },
  {
    slug: "contact-information",
    title: "Contact information",
    body: [
      "Email: khamastore26@gmail.com",
      "WhatsApp: +20 103 781 2345",
      "Based in Cairo, Egypt.",
      "Response hours: Saturday – Thursday, 10:00 AM – 10:00 PM (Cairo Time).",
    ],
  },
]

export function getPolicy(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug)
}
