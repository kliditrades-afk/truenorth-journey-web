import { useCallback, useEffect, useRef, useState } from "react";

type Level = { price: number; size: number };
type Book = { bids: Level[]; asks: Level[] };

const ENDPOINT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/openmarket-orderbook`;
const ROWS = 8;
const POLL_MS = 15_000;

const num = (v: number, d = 2) =>
  v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

type Cumulative = { price: number; total: number };

const cumulate = (levels: Level[]): Cumulative[] => {
  let total = 0;
  return levels.map((l) => {
    total += l.size;
    return { price: l.price, total };
  });
};

const DepthChart = ({ bids, asks }: { bids: Cumulative[]; asks: Cumulative[] }) => {
  const maxTotal = Math.max(bids.at(-1)?.total ?? 0, asks.at(-1)?.total ?? 0) || 1;
  const prices = [...bids.map((b) => b.price), ...asks.map((a) => a.price)];
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || 1;
  const W = 320;
  const H = 130;

  const x = (p: number) => ((p - min) / span) * W;
  const y = (t: number) => H - (t / maxTotal) * H;

  const step = (points: Cumulative[], dir: "left" | "right") => {
    if (!points.length) return "";
    const ordered = dir === "left" ? [...points].reverse() : points;
    let d = `M ${x(ordered[0].price)} ${H}`;
    let prevY = H;
    ordered.forEach((pt) => {
      d += ` L ${x(pt.price)} ${prevY} L ${x(pt.price)} ${y(pt.total)}`;
      prevY = y(pt.total);
    });
    d += ` L ${x(ordered.at(-1)!.price)} ${H} Z`;
    return d;
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[130px]" role="img" aria-label="Cumulative depth chart">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="currentColor" strokeWidth="0.5" className="text-border" />
      ))}
      <path d={step(bids, "left")} className="fill-emerald-500/20 stroke-emerald-500" strokeWidth="1" />
      <path d={step(asks, "right")} className="fill-destructive/20 stroke-destructive" strokeWidth="1" />
    </svg>
  );
};

export const OrderbookWidget = ({ symbol = "BTCUSDT" }: { symbol?: string }) => {
  const [book, setBook] = useState<Book | null>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [view, setView] = useState<"ladder" | "depth">("ladder");
  const alive = useRef(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`${ENDPOINT}?symbol=${symbol}`, {
        headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string },
      });
      if (!alive.current) return;
      setStatus(res.status);
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setError(
          json?.error === "missing_api_key"
            ? "API key not configured"
            : json?.error === "rate_limited"
              ? "Rate limited — retrying"
              : json?.error || "Feed unavailable",
        );
        return;
      }
      setError(null);
      setBook(json?.book ?? null);
      setUpdatedAt(json?.fetchedAt ?? null);
    } catch {
      if (alive.current) setError("Feed unavailable");
    }
  }, [symbol]);

  useEffect(() => {
    alive.current = true;
    load();
    const id = window.setInterval(load, POLL_MS);
    return () => {
      alive.current = false;
      window.clearInterval(id);
    };
  }, [load]);

  const asks = (book?.asks ?? []).slice().sort((a, b) => a.price - b.price).slice(0, ROWS);
  const bids = (book?.bids ?? []).slice().sort((a, b) => b.price - a.price).slice(0, ROWS);
  const cumAsks = cumulate(asks);
  const cumBids = cumulate(bids);
  const maxTotal = Math.max(cumAsks.at(-1)?.total ?? 0, cumBids.at(-1)?.total ?? 0) || 1;
  const bestAsk = asks[0]?.price ?? 0;
  const bestBid = bids[0]?.price ?? 0;
  const mid = bestAsk && bestBid ? (bestAsk + bestBid) / 2 : 0;
  const spread = bestAsk && bestBid ? bestAsk - bestBid : 0;
  const bidVol = cumBids.at(-1)?.total ?? 0;
  const askVol = cumAsks.at(-1)?.total ?? 0;
  const totalVol = bidVol + askVol || 1;
  const bidPct = (bidVol / totalVol) * 100;

  const hasData = asks.length > 0 && bids.length > 0;

  const Row = ({ level, total, side }: { level: Level; total: number; side: "ask" | "bid" }) => (
    <div className="relative grid grid-cols-3 gap-2 px-3 py-1 font-mono text-[11px] tabular-nums">
      <div
        className={`absolute inset-y-0 right-0 ${side === "ask" ? "bg-destructive/10" : "bg-emerald-500/10"}`}
        style={{ width: `${(total / maxTotal) * 100}%` }}
        aria-hidden
      />
      <span className={`relative ${side === "ask" ? "text-destructive" : "text-emerald-500"}`}>{num(level.price)}</span>
      <span className="relative text-right text-foreground">{num(level.size, 3)}</span>
      <span className="relative text-right text-muted-foreground">{num(total, 3)}</span>
    </div>
  );

  return (
    <div className="border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          // LEVEL_2_ORDERBOOK — {symbol}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
          <span className={`w-1.5 h-1.5 ${error ? "bg-destructive" : "bg-emerald-500 animate-pulse"}`} aria-hidden />
          {error ? "OFFLINE" : "LIVE (CACHED 12s)"}
        </span>
      </div>

      {/* Mobile view toggle */}
      <div className="flex border-b border-border lg:hidden">
        {(["ladder", "depth"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={`flex-1 px-3 py-2 font-mono text-[10px] uppercase tracking-wider border-r border-border last:border-r-0 ${
              view === v ? "text-primary bg-background" : "text-muted-foreground"
            }`}
          >
            {v === "ladder" ? "LADDER" : "DEPTH"}
          </button>
        ))}
      </div>

      {!hasData ? (
        <div className="p-4 space-y-1.5">
          {error ? (
            <p className="font-mono text-[11px] text-muted-foreground">&gt; feed_error: {error}</p>
          ) : (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 border border-border/60 bg-muted/30" aria-hidden />
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Ladder */}
          <div className={view === "ladder" ? "block" : "hidden lg:block"}>
            <div className="grid grid-cols-3 gap-2 px-3 py-1.5 border-b border-border font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              <span>Price</span>
              <span className="text-right">Size</span>
              <span className="text-right">Total</span>
            </div>
            <div className="flex flex-col-reverse">
              {cumAsks.map((c, i) => (
                <Row key={`a${c.price}`} level={asks[i]} total={c.total} side="ask" />
              ))}
            </div>
            <div className="flex items-center justify-between border-y border-border bg-background px-3 py-1.5 font-mono text-[10px] tabular-nums">
              <span className="text-muted-foreground uppercase tracking-wider">Mid</span>
              <span className="text-foreground">{num(mid)}</span>
              <span className="text-muted-foreground">SPRD {num(spread, 2)}</span>
            </div>
            {cumBids.map((c, i) => (
              <Row key={`b${c.price}`} level={bids[i]} total={c.total} side="bid" />
            ))}
          </div>

          {/* Depth */}
          <div className={`p-3 ${view === "depth" ? "block" : "hidden lg:block"}`}>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              // CUMULATIVE_DEPTH
            </span>
            <div className="mt-2 border border-border bg-background p-2">
              <DepthChart bids={cumBids} asks={cumAsks} />
            </div>
            <div className="mt-3 border border-border">
              <div className="flex justify-between px-2 py-1.5 font-mono text-[10px] tabular-nums">
                <span className="text-emerald-500">{num(bidPct, 1)}% BIDS</span>
                <span className="text-destructive">{num(100 - bidPct, 1)}% ASKS</span>
              </div>
              <div className="flex h-1.5 border-t border-border" aria-hidden>
                <div className="bg-emerald-500" style={{ width: `${bidPct}%` }} />
                <div className="bg-destructive" style={{ width: `${100 - bidPct}%` }} />
              </div>
            </div>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Liquidity imbalance // depth {ROWS} levels per side
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        <span>Source: OpenMarket API // proxy cached 12s // poll 15s</span>
        <span>HTTP {status ?? "---"} {updatedAt ? `// ${updatedAt.slice(11, 19)}Z` : ""}</span>
      </div>
    </div>
  );
};
