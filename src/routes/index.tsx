import React from 'react'
import { Button } from '@/components/ui/button'

export default function Index() {
  const [apiHealth, setApiHealth] = React.useState<string>('unknown')
  const [dbHealth, setDbHealth] = React.useState<string>('unknown')

  async function ping(path: string) {
    try {
      const res = await fetch(`http://127.0.0.1:8787${path}`)
      const data = await res.json()
      return JSON.stringify(data)
    } catch (e) {
      return String(e)
    }
  }

  return (
    <div className="prose dark:prose-invert">
      <h2>Welcome to the AI Newsletter Platform</h2>
      <p>Phase 1 scaffold: React Router + Tailwind, Cloudflare Worker API.</p>
      <ul>
        <li>Client: Vite + React + React Router</li>
        <li>Styling: Tailwind (shadcn/ui ready)</li>
        <li>API: Cloudflare Workers (/health)</li>
      </ul>

      <div className="not-prose mt-6 flex gap-3">
        <Button onClick={async () => setApiHealth(await ping('/health'))}>Check API Health</Button>
        <Button variant="outline" onClick={async () => setDbHealth(await ping('/db/health'))}>Check DB Health</Button>
      </div>
      <pre className="mt-4 text-xs">API: {apiHealth}</pre>
      <pre className="mt-2 text-xs">DB: {dbHealth}</pre>
    </div>
  )
}
