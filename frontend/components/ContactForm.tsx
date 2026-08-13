"use client"

import { useState, type FormEvent } from "react"

type Status = "idle" | "submitting" | "success" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setErrorMessage("")

    const formEl = event.currentTarget
    const formData = new FormData(formEl)
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      comment: String(formData.get("comment") ?? ""),
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      formEl.reset()
    } catch {
      setStatus("error")
      setErrorMessage("Could not send your message. Please try again.")
    }
  }

  if (status === "success") {
    return (
      <p className="border border-black/20 p-6 text-sm">
        Thanks for reaching out! We typically respond within 24 hours.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-xs uppercase tracking-wide text-black/60">
          Name
        </label>
        <input id="name" name="name" type="text" className="w-full rounded-[4px] border border-black/30 px-3 py-2" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-xs uppercase tracking-wide text-black/60">
          Email*
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-[4px] border border-black/30 px-3 py-2"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-xs uppercase tracking-wide text-black/60">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" className="w-full rounded-[4px] border border-black/30 px-3 py-2" />
      </div>
      <div>
        <label htmlFor="comment" className="mb-1 block text-xs uppercase tracking-wide text-black/60">
          Comment
        </label>
        <textarea id="comment" name="comment" rows={4} className="w-full rounded-[4px] border border-black/30 px-3 py-2" />
      </div>
      {status === "error" && <p className="text-sm text-red-600">{errorMessage}</p>}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-[14px] bg-black py-4 text-base text-white hover:bg-black/90 disabled:opacity-40"
      >
        {status === "submitting" ? "Sending…" : "Submit"}
      </button>
    </form>
  )
}
