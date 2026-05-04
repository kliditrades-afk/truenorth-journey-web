import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

const monthLabel = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();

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
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const events = useMemo(() => {
    // map of yyyy-mm-dd -> array of {type, cert}
    const map = new Map<string, Array<{ type: EventType; cert: Cert }>>();
    const push = (key: string, item: { type: EventType; cert: Cert }) => {
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    };
    for (const c of certificates) {
      const day = c.uploaded_at.split("T")[0];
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

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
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
        // Only ACTIVE funded accounts count toward monthly funding allocation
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

  const goPrev = () => setCursor(new Date(year, month - 1, 1));
  const goNext = () => setCursor(new Date(year, month + 1, 1));

  const selectedKey = selectedDay
    ? `${monthKeyPrefix}-${String(selectedDay).padStart(2, "0")}`
    : null;
  const selectedEvents = selectedKey ? events.get(selectedKey) || [] : [];

  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null, key: `e${i}` });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, key: `d${d}` });

  const wkdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  return (
    <section
      className="my-10 border border-[#0400CD] bg-black text-white"
      style={{ fontFamily: "'Roboto Mono', monospace", borderRadius: 0, colorScheme: "dark", backgroundColor: "#000", color: "#fff" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#0400CD] px-3 sm:px-4 py-2">
        <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#7c8cff] truncate">
          // ACCOUNT_LIFECYCLE_CALENDAR
        </span>
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto min-w-0">
          <button
            onClick={goPrev}
            className="shrink-0 border border-[#0400CD] px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-[#0400CD]/20 text-white"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>
          <span className="flex-1 sm:flex-none text-center text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.25em] text-white truncate">
            {monthLabel(cursor)}
          </span>
          <button
            onClick={goNext}
            className="shrink-0 border border-[#0400CD] px-2 py-1 text-[10px] uppercase tracking-[0.2em] hover:bg-[#0400CD]/20 text-white"
            aria-label="Next month"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Aggregator */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#0400CD]">
        <div className="border-b md:border-b-0 md:border-r border-[#0400CD] px-4 py-3">
          <div className="text-[9px] uppercase tracking-[0.3em] text-[#7c8cff]">
            MONTHLY_PAYOUT_TOTAL
          </div>
          <div className="text-lg sm:text-xl mt-1 text-white">{fmtUSD(monthlyPayoutTotal)}</div>
        </div>
        <div className="px-4 py-3">
          <div className="text-[9px] uppercase tracking-[0.3em] text-[#7c8cff]">
            MONTHLY_FUNDING_ALLOCATION_TOTAL
          </div>
          <div className="text-lg sm:text-xl mt-1 text-white">{fmtUSD(monthlyFundingTotal)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-0">
        {/* Calendar (75%) */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#0400CD]">
          <div className="grid grid-cols-7 border-b border-[#0400CD]">
            {wkdays.map((w) => (
              <div
                key={w}
                className="border-r last:border-r-0 border-[#0400CD] px-1 py-2 text-center text-[9px] uppercase tracking-[0.2em] text-[#7c8cff]"
              >
                {w}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((c, idx) => {
              if (c.day === null) {
                return (
                  <div
                    key={c.key}
                    className="border-r border-b border-[#0400CD] last:border-r-0 min-h-[64px] sm:min-h-[80px] bg-[#040026]"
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
                  onClick={() => setSelectedDay(c.day)}
                  className={`text-left ${rightEdge ? "" : "border-r"} border-b border-[#0400CD] min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 hover:bg-[#0400CD]/15 ${
                    isSelected ? "bg-[#0400CD]/30 outline outline-1 outline-[#0400CD]" : "bg-black"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-white">{String(c.day).padStart(2, "0")}</span>
                    {!evs && <span className="text-[#3a3a6a]">---</span>}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {hasPurchase && (
                      <span className="text-[8px] px-1 border border-[#7c8cff] text-[#7c8cff] uppercase tracking-wider">
                        BUY
                      </span>
                    )}
                    {hasTarget && (
                      <span className="text-[8px] px-1 border border-white text-white uppercase tracking-wider">
                        PASS
                      </span>
                    )}
                    {hasPayout && (
                      <span className="text-[8px] px-1 bg-[#0400CD] text-white uppercase tracking-wider">
                        +{fmtUSD(payoutSum)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vault (25%) */}
        <aside className="lg:col-span-1 max-h-[480px] overflow-y-auto">
          <div className="border-b border-[#0400CD] px-3 py-2 text-[9px] uppercase tracking-[0.3em] text-[#7c8cff] sticky top-0 bg-black">
            // CERTIFICATE_VAULT
          </div>
          {!selectedDay && (
            <div className="p-3 text-[10px] uppercase tracking-[0.2em] text-[#7c8cff]">
              SELECT_DATE_CELL
            </div>
          )}
          {selectedDay && selectedEvents.length === 0 && (
            <div className="p-3 text-[10px] uppercase tracking-[0.2em] text-[#7c8cff]">
              SYSTEM_STATUS: NO_LOG_DATA
            </div>
          )}
          {selectedEvents.map(({ type, cert }, i) => {
            const img = certImage(cert);
            return (
              <div key={cert.id + i} className="border-b border-[#0400CD] p-3 space-y-2">
                <div className="text-[9px] uppercase tracking-[0.25em] text-[#7c8cff]">
                  {type === "TARGET_MET"
                    ? "// TARGET_MET → CERTIFICATE"
                    : type === "PAYOUT_DATE"
                    ? "// PAYOUT_RECEIPT"
                    : "// PURCHASE_LOG"}
                </div>
                {img && (type === "TARGET_MET" || type === "PAYOUT_DATE") && (
                  <div className="border border-[#0400CD] bg-black p-1">
                    <img src={img} alt={cert.file_name} className="w-full h-auto object-contain" loading="lazy" />
                  </div>
                )}
                <dl className="text-[10px] space-y-1">
                  <div className="flex justify-between border-b border-[#0400CD]/40 pb-1">
                    <dt className="text-[#7c8cff] uppercase">FILE</dt>
                    <dd className="truncate max-w-[60%] text-white">{cert.file_name}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#0400CD]/40 pb-1">
                    <dt className="text-[#7c8cff] uppercase">PHASE</dt>
                    <dd className="text-white uppercase">{cert.phase_type}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#0400CD]/40 pb-1">
                    <dt className="text-[#7c8cff] uppercase">STATUS</dt>
                    <dd className="text-white uppercase">{cert.status.replace("_", " ")}</dd>
                  </div>
                  {cert.capital_allocation ? (
                    <div className="flex justify-between border-b border-[#0400CD]/40 pb-1">
                      <dt className="text-[#7c8cff] uppercase">CAPITAL</dt>
                      <dd className="text-white">{fmtUSD(cert.capital_allocation)}</dd>
                    </div>
                  ) : null}
                  {cert.payout_amount ? (
                    <div className="flex justify-between">
                      <dt className="text-[#7c8cff] uppercase">PAYOUT</dt>
                      <dd className="text-white">{fmtUSD(cert.payout_amount)}</dd>
                    </div>
                  ) : null}
                </dl>
                {cert.slug && (
                  <a
                    href={`/cert/${cert.slug}`}
                    className="inline-block w-full text-center border border-[#0400CD] px-2 py-1 text-[9px] uppercase tracking-[0.25em] text-white hover:bg-[#0400CD]/30"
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