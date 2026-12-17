import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type DiscountLogo = Pick<
  Database["public"]["Tables"]["discounts"]["Row"],
  "id" | "partner_name" | "logo_url" | "slug"
>;

export const BlogFieldKit = () => {
  const [firms, setFirms] = useState<DiscountLogo[]>([]);

  useEffect(() => {
    let active = true;

    const loadFirmLogos = async () => {
      try {
        const { data, error } = await supabase
          .from("discounts")
          .select("id,partner_name,logo_url,slug")
          .not("logo_url", "is", null)
          .order("created_at", { ascending: false });

        if (!active || error) return;
        setFirms(data ?? []);
      } catch {
        // Request failure (network down, storage blocked): the logo strip just stays empty.
      }
    };

    loadFirmLogos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="my-8 max-w-3xl border-y border-border/70 py-3 sm:my-10" aria-label="Prop firm code">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" aria-label="Available prop firm logos">
          {firms.map((firm) => (
            <Link
              key={firm.id}
              to={firm.slug ? `/discounts/${firm.slug}` : "/discounts"}
              aria-label={`View ${firm.partner_name} discount details`}
              title={firm.partner_name}
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-background p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <img
                src={firm.logo_url ?? undefined}
                alt={`${firm.partner_name} logo`}
                className="h-full w-full object-contain"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.closest("a")?.setAttribute("hidden", "");
                }}
              />
            </Link>
          ))}
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">
          CODE: TRADR
        </span>
      </div>
    </aside>
  );
};
