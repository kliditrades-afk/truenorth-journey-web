import { useCallback, useEffect, useRef, useState } from "react";

type Metric = { label: string; value: string };

const ENDPOINT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/openmarket-points`;
const POLL_MS = 15_000;

export const OpenMarketPointsPanel = () => {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [status, setStatus] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const alive = useRef(true);

  const load = useCallback(async () => {
    try {
      const res = await fetch(ENDPOINT, {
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
              : json?.error === "upstream_error"
                ? "API key rejected by OpenMarket"
                : json?.error || "Feed unavailable",
        );
        return;
      }
      setError(null);
      setMetrics(Array.isArray(json?.points) ? json.points : []);
      setUpdatedAt(json?.fetchedAt ?? null);
    } catch {
      if (alive.current) setError("Feed unavailable");
    }
  }, []);

  useEffect(() => {
    alive.current = true;
    load();
    const id = window.setInterval(load, POLL_MS);
    return () => {
      alive.current = false;
      window.clearInterval(id);
    };
  }, [load]);

  const hasData = metrics.length > 0;

  return (
    <div className="border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          // OPENMARKET_POINTS
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
          <span className={`w-1.5 h-1.5 ${error ? "bg-destructive" : "bg-emerald-500"}`} aria-hidden />
          {error ? "OFFLINE" : "LIVE (CACHED 12s)"}
        </span>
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
        <dl className="divide-y divide-border">
          {metrics.map((m) => (
            <div key={m.label} className="flex items-baseline justify-between gap-3 px-3 py-2">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{m.label}</dt>
              <dd className="font-mono text-[12px] tabular-nums text-foreground">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        <span>Source: OpenMarket /v1/points // proxy cached 12s // poll 15s</span>
        <span>
          HTTP {status ?? "---"} {updatedAt ? `// ${updatedAt.slice(11, 19)}Z` : ""}
        </span>
      </div>
    </div>
  );
};
