import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

const CACHE_HEADERS = {
  ...corsHeaders,
  'Content-Type': 'application/json',
  'Cache-Control': 'public, s-maxage=12, stale-while-revalidate=30',
}

// In-memory cache so the upstream API is hit at most once every 12s per instance.
let cache: { at: number; body: string } | null = null
const TTL_MS = 12_000

const SYMBOL_RE = /^[A-Za-z0-9._:-]{1,20}$/

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const url = new URL(req.url)
  const symbol = (url.searchParams.get('symbol') ?? 'BTCUSDT').toUpperCase()
  if (!SYMBOL_RE.test(symbol)) {
    return new Response(JSON.stringify({ error: 'invalid symbol' }), { status: 400, headers: CACHE_HEADERS })
  }

  const apiKey = Deno.env.get('OPENMARKET_API_KEY')
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'missing_api_key', message: 'OPENMARKET_API_KEY is not configured.' }),
      { status: 503, headers: CACHE_HEADERS },
    )
  }

  const now = Date.now()
  if (cache && now - cache.at < TTL_MS) {
    return new Response(cache.body, { headers: { ...CACHE_HEADERS, 'X-Cache': 'HIT' } })
  }

  const base = Deno.env.get('OPENMARKET_API_URL') ?? 'https://api.openmarket.xyz/v1'

  const path = `${base}/orderbook?symbol=${encodeURIComponent(symbol)}&depth=12`
  // Auth scheme is probed because OpenMarket has shipped several conventions.
  const attempts: Array<{ url: string; headers: Record<string, string> }> = [
    { url: path, headers: { 'X-API-Key': apiKey } },
    { url: path, headers: { Authorization: `Bearer ${apiKey}` } },
    { url: path, headers: { 'api-key': apiKey } },
    { url: path, headers: { apikey: apiKey } },
    { url: `${path}&api_key=${encodeURIComponent(apiKey)}`, headers: {} },
  ]

  try {
    let upstream: Response | null = null
    let text = ''
    for (const attempt of attempts) {
      upstream = await fetch(attempt.url, {
        headers: { ...attempt.headers, Accept: 'application/json' },
      })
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
        { status: upstream.status === 429 ? 429 : 502, headers: CACHE_HEADERS },
      )
    }

    let raw: unknown
    try {
      raw = JSON.parse(text)
    } catch {
      return new Response(JSON.stringify({ error: 'bad_upstream_payload' }), { status: 502, headers: CACHE_HEADERS })
    }

    const body = JSON.stringify({ symbol, fetchedAt: new Date().toISOString(), book: normalize(raw) })
    cache = { at: now, body }
    return new Response(body, { headers: { ...CACHE_HEADERS, 'X-Cache': 'MISS' } })
  } catch (e) {
    return new Response(
      JSON.stringify({ error: 'proxy_failure', message: e instanceof Error ? e.message : 'unknown' }),
      { status: 502, headers: CACHE_HEADERS },
    )
  }
})

type Level = { price: number; size: number }

function normalize(raw: any): { bids: Level[]; asks: Level[] } {
  const src = raw?.data ?? raw?.result ?? raw ?? {}
  return { bids: levels(src.bids ?? src.buy ?? []), asks: levels(src.asks ?? src.sell ?? []) }
}

function levels(input: any): Level[] {
  if (!Array.isArray(input)) return []
  return input
    .map((l: any) => {
      if (Array.isArray(l)) return { price: Number(l[0]), size: Number(l[1]) }
      return { price: Number(l?.price ?? l?.p), size: Number(l?.size ?? l?.quantity ?? l?.amount ?? l?.q) }
    })
    .filter((l) => Number.isFinite(l.price) && Number.isFinite(l.size) && l.size > 0)
}
