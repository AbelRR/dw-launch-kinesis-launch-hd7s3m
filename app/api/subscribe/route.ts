import { NextRequest } from 'next/server'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { email?: string }
    const email = (body.email || '').trim().toLowerCase()
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'invalid email' }), { status: 400 })
    }

    // Forward to Deep World subscribe webhook
    const upstream = process.env.DEEPWORLD_SUBSCRIBE_URL || 'http://localhost:3000/api/notion/launch/subscribe'
    const launchBrand = process.env.DEEPWORLD_LAUNCH_BRAND || 'Kinesis Launch'
    if (upstream) {
      const response = await fetch(upstream, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-launch-brand': launchBrand,
        },
        body: JSON.stringify({ email, source: 'launchpad' }),
      })
      if (!response.ok) {
        return new Response(JSON.stringify({ ok: false, error: 'subscribe upstream failed' }), { status: 502 })
      }
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'server error' }), { status: 500 })
  }
}
