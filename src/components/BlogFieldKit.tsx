import { useEffect, useState } from "react";
import { ArrowUpRight, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type DiscountLogo = Pick<
  Database["public"]["Tables"]["discounts"]["Row"],
  "id" | "partner_name" | "logo_url"
>;

export const BlogFieldKit = () => {
  const [firms, setFirms] = useState<DiscountLogo[]>([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;

    const loadFirmLogos = async () => {
      const { data, error } = await supabase
        .from("discounts")
        .select("id,partner_name,logo_url")
        .not("logo_url", "is", null)
        .order("created_at", { ascending: false })
        .limit(8);

      if (!active) return;
      if (error) {
        setLoadError(true);
        return;
      }
      setFirms(data ?? []);
    };

    loadFirmLogos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="my-8 max-w-3xl border-y border-border/70 py-4 sm:my-10 sm:py-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-start gap-3">
          <Ticket className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden />
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
              // SIDE NOTE
            </span>
            <h2 className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-foreground">
              Prop firm codes
            </h2>
            <p className="mt-1 text-xs text-muted-foreground font-body">
              The current code sheet lives in the field kit.
            </p>
          </div>
        </div>
        <Link
          to="/discounts"
          className="inline-flex w-fit items-center gap-1.5 border-b border-primary/50 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary hover:border-primary hover:text-foreground"
        >
          open field kit
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-border/50 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2" aria-label="Available prop firm logos">
          {firms.map((firm) => (
            <img
              key={firm.id}
              src={firm.logo_url ?? undefined}
              alt={`${firm.partner_name} logo`}
              title={firm.partner_name}
              className="h-8 w-8 rounded-sm border border-border bg-background object-contain p-1"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ))}
          {loadError && (
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              logos unavailable
            </span>
          )}
          {!loadError && firms.length === 0 && (
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              loading firms
            </span>
          )}
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">
          CODE: TRADR
        </span>
      </div>
    </aside>
  );
};
