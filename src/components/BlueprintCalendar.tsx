import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Cert {
  id: string;
  certificate_type: string;
  file_name: string;
  file_path?: string | null;
  image_url?: string | null;
  uploaded_at: string;
  capital_allocation: number | null;
  payout_amount: number | null;
  challenge_account_spend: number | null;
  status: string;
  phase_type: string;
  slug?: string | null;
}

interface Props {
  certificates: Cert[];
}

type EventType = "PURCHASE_DATE" | "TARGET_MET" | "PAYOUT_DATE";

const fmtUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

// UTC-locked month label (timezone-agnostic across locales)
const monthLabel = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).toUpperCase();

// Always parse the calendar bucket-day in UTC so users in any locale see the same cell
const utcDayKey = (iso: string) => {
  const d = new Date(iso);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const certImage = (c: Cert) => {
  if (c.image_url) return c.image_url;
  if (!c.file_path) return null;
  const bucket =
    c.certificate_type === "funding"
      ? "funding-certificates"
      : c.certificate_type === "payout"
      ? "payout-certificates"
      : "certificates";
  return supabase.storage.from(bucket).getPublicUrl(c.file_path).data.publicUrl;
};

export const BlueprintCalendar = ({ certificates }: Props) => {
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  });
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [focusedDay, setFocusedDay] = useState<number>(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const events = useMemo(() => {
    const map = new Map<string, Array<{ type: EventType; cert: Cert }>>();
    const push = (key: string, item: { type: EventType; cert: Cert }) => {
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    };
    for (const c of certificates) {
      const day = utcDayKey(c.uploaded_at);
      if (c.certificate_type === "funding") {
        push(day, { type: "PURCHASE_DATE", cert: c });
        if (c.status === "active" || c.status === "withdrawn") {
          push(day, { type: "TARGET_MET", cert: c });
        }
      }
      if (c.certificate_type === "payout" && (c.payout_amount || 0) > 0) {
        push(day, { type: "PAYOUT_DATE", cert: c });
      }
    }
    return map;
  }, [certificates]);

  const year = cursor.getUTCFullYear();
  const month = cursor.getUTCMonth();
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const monthKeyPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;

  const monthlyPayoutTotal = useMemo(() => {
    let sum = 0;
    events.forEach((arr, key) => {
      if (!key.startsWith(monthKeyPrefix)) return;
      arr.forEach((e) => {
        if (e.type === "PAYOUT_DATE") sum += e.cert.payout_amount || 0;
      });
    });
    return sum;
  }, [events, monthKeyPrefix]);

  const monthlyFundingTotal = useMemo(() => {
    let sum = 0;
    events.forEach((arr, key) => {
      if (!key.startsWith(monthKeyPrefix)) return;
      arr.forEach((e) => {
        if (
          e.type === "PURCHASE_DATE" &&
          e.cert.status === "active" &&
          e.cert.phase_type === "funded"
        ) {
          sum += e.cert.capital_allocation || 0;
        }
      });
    });
    return sum;
  }, [events, monthKeyPrefix]);

  const goPrev = useCallback(() => {
    setCursor(new Date(Date.UTC(year, month - 1, 1)));
    setSelectedDay(null);
    setFocusedDay(1);
  }, [year, month]);
  const goNext = useCallback(() => {
    setCursor(new Date(Date.UTC(year, month + 1, 1)));
    setSelectedDay(null);
    setFocusedDay(1);
  }, [year, month]);

  const selectedKey = selectedDay
    ? `${monthKeyPrefix}-${String(selectedDay).padStart(2, "0")}`
    : null;
  const selectedEvents = selectedKey ? events.get(selectedKey) || [] : [];

  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null, key: `e${i}` });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, key: `d${d}` });

  const wkdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  // Keyboard nav within the day grid
  const onGridKeyDown = (e: React.KeyboardEvent) => {
    let next = focusedDay;
    if (e.key === "ArrowRight") next = Math.min(daysInMonth, focusedDay + 1);
    else if (e.key === "ArrowLeft") next = Math.max(1, focusedDay - 1);
    else if (e.key === "ArrowDown") next = Math.min(daysInMonth, focusedDay + 7);
    else if (e.key === "ArrowUp") next = Math.max(1, focusedDay - 7);
    else if (e.key === "Home") next = 1;
    else if (e.key === "End") next = daysInMonth;
    else if (e.key === "PageUp") { e.preventDefault(); goPrev(); return; }
    else if (e.key === "PageDown") { e.preventDefault(); goNext(); return; }
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedDay(focusedDay);
      return;
    } else return;
    e.preventDefault();
    setFocusedDay(next);
  };

  useEffect(() => {
    if (!gridRef.current) return;
    const btn = gridRef.current.querySelector<HTMLButtonElement>(`[data-day="${focusedDay}"]`);
    btn?.focus();
  }, [focusedDay]);

  const exportCsv = () => {
    const rows: string[] = [
      "date_utc,event_type,phase,status,capital_allocation_usd,payout_amount_usd,file_name,slug",
    ];
    let monthFundingSum = 0;
    let monthPayoutSum = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${monthKeyPrefix}-${String(d).padStart(2, "0")}`;
      const evs = events.get(key);
      if (!evs) continue;
      evs.forEach(({ type, cert }) => {
        const cap = cert.capital_allocation || 0;
        const pay = cert.payout_amount || 0;
        if (type === "PURCHASE_DATE" && cert.status === "active" && cert.phase_type === "funded") {
          monthFundingSum += cap;
        }
        if (type === "PAYOUT_DATE") monthPayoutSum += pay;
        rows.push([
          key,
          type,
          cert.phase_type,
          cert.status,
          cap,
          pay,
          `"${(cert.file_name || "").replace(/"/g, '""')}"`,
          cert.slug || "",
        ].join(","));
      });
    }
    rows.push("");
    rows.push(`SUMMARY,${monthKeyPrefix},MONTHLY_FUNDING_ALLOCATION_TOTAL,,${monthFundingSum},,,`);
    rows.push(`SUMMARY,${monthKeyPrefix},MONTHLY_PAYOUT_TOTAL,,,${monthPayoutSum},,`);

    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `truenorthtradr_${monthKeyPrefix}_funding_log.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      className="my-10 border border-foreground/30 bg-background text-foreground"
      style={{ fontFamily: "'JetBrains Mono','Roboto Mono',monospace", borderRadius: 0 }}
      aria-label="Account lifecycle calendar"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-foreground/30 px-3 sm:px-4 py-2">
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground truncate">
          // ACCOUNT_LIFECYCLE_CALENDAR &middot; UTC
        </span>
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto min-w-0">
          <button
            onClick={goPrev}
            className="shrink-0 border border-foreground/40 px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>
          <span
            className="flex-1 sm:flex-none text-center text-[11px] sm:text-xs uppercase tracking-[0.2em] truncate"
            aria-live="polite"
          >
            {monthLabel(cursor)}
          </span>
          <button
            onClick={goNext}
            className="shrink-0 border border-foreground/40 px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Next month"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
          <button
            onClick={exportCsv}
            className="shrink-0 inline-flex items-center gap-1 border border-foreground/40 px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Export current month as CSV"
            title="Export CSV"
          >
            <Download className="w-3 h-3" /> CSV
          </button>
        </div>
      </div>

      {/* Aggregator */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-foreground/30">
        <div className="border-b md:border-b-0 md:border-r border-foreground/30 px-4 py-3">
          <div className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            MONTHLY_PAYOUT_TOTAL
          </div>
          <div className="text-lg sm:text-xl mt-1">{fmtUSD(monthlyPayoutTotal)}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            MONTHLY_FUNDING_ALLOCATION_TOTAL
          </div>
          <div className="text-lg sm:text-xl mt-1">{fmtUSD(monthlyFundingTotal)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-0">
        {/* Calendar */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-foreground/30">
          <div className="grid grid-cols-7 border-b border-foreground/30">
            {wkdays.map((w) => (
              <div
                key={w}
                className="border-r last:border-r-0 border-foreground/30 px-1 py-2 text-center text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                {w}
              </div>
            ))}
          </div>
          <div
            ref={gridRef}
            className="grid grid-cols-7"
            role="grid"
            aria-label={`Calendar for ${monthLabel(cursor)} (UTC)`}
            onKeyDown={onGridKeyDown}
          >
            {cells.map((c, idx) => {
              if (c.day === null) {
                return (
                  <div
                    key={c.key}
                    role="gridcell"
                    aria-hidden="true"
                    className="border-r border-b border-foreground/20 last:border-r-0 min-h-[64px] sm:min-h-[80px] bg-muted/20"
                  />
                );
              }
              const key = `${monthKeyPrefix}-${String(c.day).padStart(2, "0")}`;
              const evs = events.get(key);
              const hasPurchase = evs?.some((e) => e.type === "PURCHASE_DATE");
              const hasTarget = evs?.some((e) => e.type === "TARGET_MET");
              const hasPayout = evs?.some((e) => e.type === "PAYOUT_DATE");
              const payoutSum =
                evs?.filter((e) => e.type === "PAYOUT_DATE").reduce((s, e) => s + (e.cert.payout_amount || 0), 0) || 0;
              const isSelected = selectedDay === c.day;
              const rightEdge = (idx + 1) % 7 === 0;
              return (
                <button
                  key={c.key}
                  type="button"
                  data-day={c.day}
                  role="gridcell"
                  aria-selected={isSelected}
                  aria-label={`${key} UTC${evs ? `, ${evs.length} event${evs.length > 1 ? "s" : ""}` : ", no events"}`}
                  tabIndex={focusedDay === c.day ? 0 : -1}
                  onClick={() => { setSelectedDay(c.day!); setFocusedDay(c.day!); }}
                  className={`text-left ${rightEdge ? "" : "border-r"} border-b border-foreground/20 min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 hover:bg-foreground/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground ${
                    isSelected ? "bg-foreground/10 ring-1 ring-inset ring-foreground" : "bg-background"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span>{String(c.day).padStart(2, "0")}</span>
                    {!evs && <span className="text-muted-foreground/50">---</span>}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {hasPurchase && (
                      <span className="text-[8px] px-1 border border-foreground/50 uppercase tracking-wider">
                        BUY
                      </span>
                    )}
                    {hasTarget && (
                      <span className="text-[8px] px-1 border border-foreground uppercase tracking-wider">
                        PASS
                      </span>
                    )}
                    {hasPayout && (
                      <span className="text-[8px] px-1 bg-foreground text-background uppercase tracking-wider">
                        +{fmtUSD(payoutSum)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vault */}
        <aside className="lg:col-span-1 max-h-[480px] overflow-y-auto" aria-label="Certificate vault">
          <div className="border-b border-foreground/30 px-3 py-2 text-[9px] uppercase tracking-[0.3em] text-muted-foreground sticky top-0 bg-background">
            // CERTIFICATE_VAULT
          </div>
          {!selectedDay && (
            <div className="p-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              SELECT_DATE_CELL
            </div>
          )}
          {selectedDay && selectedEvents.length === 0 && (
            <div className="p-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              SYSTEM_STATUS: NO_LOG_DATA
            </div>
          )}
          {selectedEvents.map(({ type, cert }, i) => {
            const img = certImage(cert);
            return (
              <div key={cert.id + i} className="border-b border-foreground/30 p-3 space-y-2">
                <div className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                  {type === "TARGET_MET"
                    ? "// TARGET_MET → CERTIFICATE"
                    : type === "PAYOUT_DATE"
                    ? "// PAYOUT_RECEIPT"
                    : "// PURCHASE_LOG"}
                </div>
                {img && (type === "TARGET_MET" || type === "PAYOUT_DATE") && (
                  <div className="border border-foreground/30 p-1">
                    <img src={img} alt={cert.file_name} className="w-full h-auto object-contain" loading="lazy" />
                  </div>
                )}
                <dl className="text-[10px] space-y-1">
                  <div className="flex justify-between border-b border-foreground/20 pb-1">
                    <dt className="text-muted-foreground uppercase">FILE</dt>
                    <dd className="truncate max-w-[60%]">{cert.file_name}</dd>
                  </div>
                  <div className="flex justify-between border-b border-foreground/20 pb-1">
                    <dt className="text-muted-foreground uppercase">PHASE</dt>
                    <dd className="uppercase">{cert.phase_type}</dd>
                  </div>
                  <div className="flex justify-between border-b border-foreground/20 pb-1">
                    <dt className="text-muted-foreground uppercase">STATUS</dt>
                    <dd className="uppercase">{cert.status.replace("_", " ")}</dd>
                  </div>
                  {cert.capital_allocation ? (
                    <div className="flex justify-between border-b border-foreground/20 pb-1">
                      <dt className="text-muted-foreground uppercase">CAPITAL</dt>
                      <dd>{fmtUSD(cert.capital_allocation)}</dd>
                    </div>
                  ) : null}
                  {cert.payout_amount ? (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground uppercase">PAYOUT</dt>
                      <dd>{fmtUSD(cert.payout_amount)}</dd>
                    </div>
                  ) : null}
                </dl>
                {cert.slug && (
                  <a
                    href={`/cert/${cert.slug}`}
                    className="inline-block w-full text-center border border-foreground/40 px-2 py-1 text-[9px] uppercase tracking-[0.25em] hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    OPEN_DOSSIER
                  </a>
                )}
              </div>
            );
          })}
        </aside>
      </div>
    </section>
  );
};

export default BlueprintCalendar;
