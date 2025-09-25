import { createClient } from '@libsql/client'

type Env = {
  TURSO_DATABASE_URL?: string
  TURSO_AUTH_TOKEN?: string
}

const json = (body: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': '*',
    },
    ...init,
  })

const notFound = () =>
  new Response('Not found', {
    status: 404,
    headers: { 'access-control-allow-origin': '*' },
  })

const corsPreflight = (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'GET,POST,OPTIONS',
        'access-control-allow-headers': 'content-type,authorization',
      },
    })
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const pre = corsPreflight(req)
    if (pre) return pre

    const url = new URL(req.url)

    if (url.pathname === '/health') {
      return json({ ok: true, ts: Date.now() })
    }

    if (url.pathname === '/db/health') {
      if (!env.TURSO_DATABASE_URL || !env.TURSO_AUTH_TOKEN) {
        return json({ ok: false, error: 'Missing Turso envs' })
      }
      try {
        const client = createClient({
          url: env.TURSO_DATABASE_URL,
          authToken: env.TURSO_AUTH_TOKEN,
        })
        const rs = await client.execute('SELECT 1 as one')
        return json({ ok: true, result: rs.rows })
      } catch (e: any) {
        return json({ ok: false, error: String(e?.message || e) }, { status: 500 })
      }
    }

    return notFound()
  },
}
