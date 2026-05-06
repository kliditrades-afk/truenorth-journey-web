import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import tntLogo from "@/assets/tnt-logo.png";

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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const captureRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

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

  // Monthly events list + PnL/ROI for the export image
  const monthEventList = useMemo(() => {
    const rows: Array<{
      day: string;
      type: EventType;
      label: string;
      file: string;
      phase: string;
      status: string;
      amount: number;
      sign: 1 | -1;
    }> = [];
    events.forEach((arr, key) => {
      if (!key.startsWith(monthKeyPrefix)) return;
      const day = key.slice(-2);
      arr.forEach(({ type, cert }) => {
        if (type === "PURCHASE_DATE") {
          rows.push({
            day,
            type,
            label: "BUY",
            file: cert.file_name,
            phase: cert.phase_type,
            status: cert.status,
            amount: cert.challenge_account_spend || 0,
            sign: -1,
          });
        } else if (type === "TARGET_MET") {
          rows.push({
            day,
            type,
            label: "PASS",
            file: cert.file_name,
            phase: cert.phase_type,
            status: cert.status,
            amount: 0,
            sign: 1,
          });
        } else if (type === "PAYOUT_DATE") {
          rows.push({
            day,
            type,
            label: "PAYOUT",
            file: cert.file_name,
            phase: cert.phase_type,
            status: cert.status,
            amount: cert.payout_amount || 0,
            sign: 1,
          });
        }
      });
    });
    rows.sort((a, b) => a.day.localeCompare(b.day));
    return rows;
  }, [events, monthKeyPrefix]);

  const monthlySpendTotal = useMemo(
    () =>
      monthEventList
        .filter((r) => r.type === "PURCHASE_DATE")
        .reduce((s, r) => s + r.amount, 0),
    [monthEventList]
  );
  const monthlyPnL = monthlyPayoutTotal - monthlySpendTotal;
  const monthlyROI =
    monthlySpendTotal > 0
      ? Math.round(((monthlyPayoutTotal - monthlySpendTotal) / monthlySpendTotal) * 100)
      : 0;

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
    // preventScroll avoids auto-anchoring the page to the calendar on mount/nav
    btn?.focus({ preventScroll: true });
  }, [focusedDay]);

  const exportPng = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    const monthName = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
    try {
      const dataUrl = await toPng(exportRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: "hsl(222, 47%, 6%)",
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `truenorthtradr_${monthKeyPrefix}_monthly_report.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast.success(`Success! ${monthName} report has been exported as a PNG.`, { duration: 4000 });
    } catch (err) {
      console.error("PNG export failed", err);
      toast.error("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  // Verification: first & last raw UTC event timestamps for the active month
  const monthEventTimestamps = useMemo(() => {
    const stamps: string[] = [];
    events.forEach((arr, key) => {
      if (!key.startsWith(monthKeyPrefix)) return;
      arr.forEach((e) => stamps.push(e.cert.uploaded_at));
    });
    stamps.sort();
    return { first: stamps[0] || null, last: stamps[stamps.length - 1] || null, count: stamps.length };
  }, [events, monthKeyPrefix]);

  return (
    <section
      ref={captureRef}
      className="my-10 border border-foreground/30 bg-background text-foreground"
      style={{ fontFamily: "'JetBrains Mono','Roboto Mono',monospace", borderRadius: 0 }}
      aria-label="Account lifecycle calendar"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-foreground/30 px-3 sm:px-4 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground truncate">
            // ACCOUNT_LIFECYCLE_CALENDAR
          </span>
          <span
            className="shrink-0 border border-foreground/40 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-foreground/80"
            title="All dates rendered in Coordinated Universal Time"
          >
            Timezone: UTC
          </span>
        </div>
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
            onClick={exportPng}
            disabled={exporting}
            className="shrink-0 inline-flex items-center gap-1 border border-foreground/40 px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50"
            aria-label="Export current month as PNG image"
            title="Export PNG"
          >
            <Download className="w-3 h-3" /> {exporting ? "…" : "PNG"}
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

      {/* Verification strip — raw UTC timestamps for first/last event of the month */}
      <div className="border-b border-foreground/30 px-3 sm:px-4 py-2 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
        <div className="truncate">
          // VERIFY · MONTH: <span className="text-foreground">{monthKeyPrefix}</span>
        </div>
        <div className="truncate">
          FIRST_EVT_UTC: <span className="text-foreground">{monthEventTimestamps.first ?? "—"}</span>
        </div>
        <div className="truncate">
          LAST_EVT_UTC: <span className="text-foreground">{monthEventTimestamps.last ?? "—"}</span>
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
                  onClick={() => {
                    setSelectedDay(c.day!);
                    setFocusedDay(c.day!);
                    if (evs && evs.length > 0) setDrawerOpen(true);
                  }}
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
                      <span
                        className="text-[8px] px-1 border uppercase tracking-wider"
                        style={{ color: "#ef4444", borderColor: "#ef4444" }}
                        title="Buy / expense"
                      >
                        BUY
                      </span>
                    )}
                    {hasTarget && (
                      <span
                        className="text-[8px] px-1 border uppercase tracking-wider"
                        style={{ color: "#10b981", borderColor: "#10b981" }}
                        title="Target met / pass"
                      >
                        PASS
                      </span>
                    )}
                    {hasPayout && (
                      <span
                        className="text-[8px] px-1 uppercase tracking-wider"
                        style={{ backgroundColor: "#10b981", color: "#000" }}
                        title="Payout received"
                      >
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

      {/* Side drawer — opens on event click, shows certificate image + metadata */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md overflow-y-auto bg-background text-foreground border-l border-foreground/30"
          style={{ fontFamily: "'JetBrains Mono','Roboto Mono',monospace", borderRadius: 0 }}
        >
          <SheetHeader>
            <SheetTitle className="text-xs uppercase tracking-[0.25em]">
              {selectedKey ? `// ${selectedKey} UTC` : "// LOG"}
            </SheetTitle>
            <SheetDescription className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {selectedEvents.length} event{selectedEvents.length === 1 ? "" : "s"} on this date
            </SheetDescription>
          </SheetHeader>
          <div className="mt-4 space-y-4">
            {selectedEvents.length === 0 && (
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                NO_LOG_DATA
              </div>
            )}
            {selectedEvents.map(({ type, cert }, i) => {
              const img = certImage(cert);
              const accent =
                type === "PURCHASE_DATE" ? "#ef4444" : "#10b981";
              return (
                <div key={cert.id + "-drawer-" + i} className="border border-foreground/30 p-3 space-y-2">
                  <div
                    className="text-[9px] uppercase tracking-[0.25em]"
                    style={{ color: accent }}
                  >
                    {type === "TARGET_MET"
                      ? "// TARGET_MET → CERTIFICATE"
                      : type === "PAYOUT_DATE"
                      ? "// PAYOUT_RECEIPT"
                      : "// PURCHASE_LOG (EXPENSE)"}
                  </div>
                  {img && (
                    <div className="border border-foreground/30 p-1 bg-background">
                      <img
                        src={img}
                        alt={cert.file_name}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <dl className="text-[10px] space-y-1">
                    <div className="flex justify-between gap-2 border-b border-foreground/20 pb-1">
                      <dt className="text-muted-foreground uppercase">FILE</dt>
                      <dd className="truncate text-right">{cert.file_name}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-foreground/20 pb-1">
                      <dt className="text-muted-foreground uppercase">PHASE</dt>
                      <dd className="uppercase">{cert.phase_type}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-foreground/20 pb-1">
                      <dt className="text-muted-foreground uppercase">STATUS</dt>
                      <dd className="uppercase">{cert.status.replace("_", " ")}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-foreground/20 pb-1">
                      <dt className="text-muted-foreground uppercase">UTC_TS</dt>
                      <dd className="truncate text-right">{cert.uploaded_at}</dd>
                    </div>
                    {cert.capital_allocation ? (
                      <div className="flex justify-between gap-2 border-b border-foreground/20 pb-1">
                        <dt className="text-muted-foreground uppercase">CAPITAL</dt>
                        <dd>{fmtUSD(cert.capital_allocation)}</dd>
                      </div>
                    ) : null}
                    {cert.payout_amount ? (
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground uppercase">PAYOUT</dt>
                        <dd>{fmtUSD(cert.payout_amount)}</dd>
                      </div>
                    ) : null}
                  </dl>
                  {cert.slug && (
                    <a
                      href={`/cert/${cert.slug}`}
                      className="inline-block w-full text-center border border-foreground/40 px-2 py-1 text-[9px] uppercase tracking-[0.25em] hover:bg-foreground/10"
                    >
                      OPEN_DOSSIER
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>

      {/* Hidden monthly export card — styled like detailed-stats export PNG */}
      <div className="fixed -left-[9999px] top-0" aria-hidden="true">
        <div
          ref={exportRef}
          className="w-[760px] rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, hsl(222, 47%, 8%), hsl(222, 47%, 4%))",
            fontFamily: "'JetBrains Mono','Roboto Mono',monospace",
          }}
        >
          <div
            className="h-1.5"
            style={{
              background:
                "linear-gradient(90deg, hsl(241, 100%, 50%), hsl(280, 80%, 50%), hsl(241, 100%, 50%))",
            }}
          />
          <div className="p-8 text-white">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                <img src={tntLogo} alt="truenorthtradr" className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold tracking-tight">truenorthtradr</h2>
                <p className="text-xs text-white/50">Monthly Account Lifecycle Report</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Month (UTC)</p>
                <p className="text-sm text-white/80">{monthLabel(cursor)}</p>
              </div>
            </div>

            {/* Hero PnL */}
            <div
              className="mb-5 p-5 rounded-xl text-center"
              style={{
                background:
                  "linear-gradient(135deg, hsl(241, 100%, 40% / 0.15), hsl(280, 80%, 50% / 0.10))",
              }}
            >
              <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1">Monthly PnL</p>
              <p
                className="text-4xl font-bold"
                style={{ color: monthlyPnL >= 0 ? "#34d399" : "#f87171" }}
              >
                {fmtUSD(monthlyPnL)}
              </p>
              <p className="text-xs text-white/40 mt-1">
                ROI:{" "}
                <span style={{ color: monthlyROI >= 0 ? "#34d399" : "#f87171" }}>
                  {monthlyROI}%
                </span>
              </p>
            </div>

            {/* Summary boxes */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="p-4 rounded-lg" style={{ backgroundColor: "hsl(142,76%,36% / 0.15)" }}>
                <p className="text-xs text-white/70 mb-1">Payouts</p>
                <p className="text-lg font-bold">{fmtUSD(monthlyPayoutTotal)}</p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: "hsl(0,84%,60% / 0.15)" }}>
                <p className="text-xs text-white/70 mb-1">Spend</p>
                <p className="text-lg font-bold">{fmtUSD(monthlySpendTotal)}</p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: "hsl(241,100%,50% / 0.15)" }}>
                <p className="text-xs text-white/70 mb-1">Funded Allocated</p>
                <p className="text-lg font-bold">{fmtUSD(monthlyFundingTotal)}</p>
              </div>
            </div>

            {/* Events table */}
            <div className="rounded-lg overflow-hidden border border-white/10">
              <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-white/5 text-[10px] uppercase tracking-wider text-white/50">
                <div className="col-span-1">Day</div>
                <div className="col-span-2">Event</div>
                <div className="col-span-5">File</div>
                <div className="col-span-2">Phase</div>
                <div className="col-span-2 text-right">Amount</div>
              </div>
              <div className="max-h-[520px]">
                {monthEventList.length === 0 && (
                  <div className="px-3 py-6 text-center text-[11px] text-white/40 uppercase tracking-wider">
                    No events recorded for this month
                  </div>
                )}
                {monthEventList.map((r, i) => {
                  const color =
                    r.type === "PURCHASE_DATE"
                      ? "#f87171"
                      : r.type === "PAYOUT_DATE"
                      ? "#34d399"
                      : "#a7f3d0";
                  return (
                    <div
                      key={i}
                      className="grid grid-cols-12 gap-2 px-3 py-2 text-[11px] border-t border-white/5"
                    >
                      <div className="col-span-1 text-white/80">{r.day}</div>
                      <div className="col-span-2" style={{ color }}>
                        {r.label}
                      </div>
                      <div className="col-span-5 text-white/80 truncate">{r.file}</div>
                      <div className="col-span-2 text-white/60 uppercase">{r.phase}</div>
                      <div
                        className="col-span-2 text-right"
                        style={{ color: r.amount === 0 ? "rgba(255,255,255,0.5)" : color }}
                      >
                        {r.amount === 0
                          ? "—"
                          : `${r.sign < 0 ? "-" : "+"}${fmtUSD(r.amount)}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-5 mt-5 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-white/50 uppercase tracking-wider">
                  UTC · Live Data
                </span>
              </div>
              <p className="text-xs text-white/30">truenorthtradr.com/detailed-stats</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlueprintCalendar;
