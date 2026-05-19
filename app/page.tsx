'use client'
import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function subscribe(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const r = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const json = await r.json().catch(() => ({})) as { ok?: boolean }
      setStatus(r.ok && json.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="hero">
      <div>
        <div className="eyebrow">Kinesis Launch</div>
        <h1 className="title">Keyboards for Life</h1>
        <p className="tagline">Kinesis Launch</p>
        <form className="subscribe" onSubmit={subscribe}><input type="email" required placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} disabled={status === "sending" || status === "sent"} /><button disabled={status === "sending" || status === "sent"}>{status === "sent" ? "Thanks ✓" : status === "sending" ? "..." : "Subscribe"}</button></form><div className="status" role="status" aria-live="polite">{status === "sent" ? "You are on the list. Check your inbox for a welcome note." : status === "error" ? "Something went sideways. Try again in a moment." : ""}</div>
      </div>
    </main>
  )
}
