import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

const JSON_HEADERS = {
  ...corsHeaders,
  'Content-Type': 'application/json',
  'Cache-Control': 'public, s-maxage=12, stale-while-revalidate=30',
}

// In-memory cache so the upstream API is hit at most once every 12s per instance.
let cache: { at: number; body: string } | null = null
const TTL_MS = 12_000

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const apiKey = Deno.env.get('OPENMARKET_API_KEY')
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'missing_api_key', message: 'OPENMARKET_API_KEY is not configured.' }),
      { status: 503, headers: JSON_HEADERS },
    )
  }

  const now = Date.now()
  if (cache && now - cache.at < TTL_MS) {
    return new Response(cache.body, { headers: { ...JSON_HEADERS, 'X-Cache': 'HIT' } })
  }

  const base = (Deno.env.get('OPENMARKET_API_URL') ?? 'https://api.openmarket.xyz').replace(/\/$/, '')
  const endpoint = `${base}/v1/points`

  // Auth scheme is probed because OpenMarket has shipped several conventions.
  const attempts: Array<{ url: string; headers: Record<string, string> }> = [
    { url: endpoint, headers: { 'X-API-Key': apiKey } },
    { url: endpoint, headers: { Authorization: `Bearer ${apiKey}` } },
    { url: endpoint, headers: { 'api-key': apiKey } },
    { url: endpoint, headers: { apikey: apiKey } },
    { url: `${endpoint}?api_key=${encodeURIComponent(apiKey)}`, headers: {} },
  ]

  try {
    let upstream: Response | null = null
    let text = ''
    for (const attempt of attempts) {
      upstream = await fetch(attempt.url, { headers: { ...attempt.headers, Accept: 'application/json' } })
      text = await upstream.text()
      if (upstream.status !== 401 && upstream.status !== 403) break
    }
    if (!upstream) throw new Error('no upstream response')

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({
          error: upstream.status === 429 ? 'rate_limited' : 'upstream_error',
          status: upstream.status,
          message: text.slice(0, 300),
        }),
        { status: upstream.status === 429 ? 429 : 502, headers: JSON_HEADERS },
      )
    }

    let raw: unknown
    try {
      raw = JSON.parse(text)
    } catch {
      return new Response(JSON.stringify({ error: 'bad_upstream_payload' }), { status: 502, headers: JSON_HEADERS })
    }

    const body = JSON.stringify({ fetchedAt: new Date().toISOString(), points: normalize(raw) })
    cache = { at: now, body }
    return new Response(body, { headers: { ...JSON_HEADERS, 'X-Cache': 'MISS' } })
  } catch (e) {
    return new Response(
      JSON.stringify({ error: 'proxy_failure', message: e instanceof Error ? e.message : 'unknown' }),
      { status: 502, headers: JSON_HEADERS },
    )
  }
})

type Metric = { label: string; value: string }

// Flattens whatever shape /v1/points returns into ordered label/value metrics.
function normalize(raw: any): Metric[] {
  const src = raw?.data ?? raw?.result ?? raw
  if (Array.isArray(src)) {
    return src.slice(0, 12).flatMap((row: any, i: number) =>
      row && typeof row === 'object' ? flatten(row, `#${i + 1}`) : [{ label: `#${i + 1}`, value: String(row) }],
    )
  }
  if (src && typeof src === 'object') return flatten(src)
  return []
}

function flatten(obj: Record<string, unknown>, prefix = ''): Metric[] {
  const out: Metric[] = []
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined) continue
    const label = (prefix ? `${prefix} ${k}` : k).replace(/[_-]+/g, ' ').toUpperCase()
    if (typeof v === 'object' && !Array.isArray(v)) {
      out.push(...flatten(v as Record<string, unknown>, label))
    } else if (Array.isArray(v)) {
      out.push({ label, value: String(v.length) })
    } else {
      out.push({ label, value: typeof v === 'number' ? v.toLocaleString('en-US') : String(v) })
    }
    if (out.length >= 24) break
  }
  return out
}
