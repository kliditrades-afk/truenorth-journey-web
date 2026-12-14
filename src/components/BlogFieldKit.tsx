import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type DiscountLogo = Pick<
  Database["public"]["Tables"]["discounts"]["Row"],
  "id" | "partner_name" | "logo_url"
>;

const localFirmLogos: DiscountLogo[] = [
  {
    id: "local-trading-pit",
    partner_name: "The Trading Pit",
    logo_url: "/lovable-uploads/trading-pit-logo.jpeg",
  },
  {
    id: "local-repla",
    partner_name: "Repla",
    logo_url: "/lovable-uploads/repla.jpeg",
  },
  {
    id: "local-signal8",
    partner_name: "Signal 8",
    logo_url: "/lovable-uploads/signal8.jpeg",
  },
  {
    id: "local-trdwork",
    partner_name: "TRD Work",
    logo_url: "/lovable-uploads/trdwork.jpeg",
  },
];

const mergeFirmLogos = (databaseLogos: DiscountLogo[]): DiscountLogo[] => {
  const logos = new Map<string, DiscountLogo>();
  [...localFirmLogos, ...databaseLogos].forEach((firm) => {
    if (firm.logo_url) logos.set(firm.logo_url, firm);
  });
  return Array.from(logos.values());
};

export const BlogFieldKit = () => {
  const [firms, setFirms] = useState<DiscountLogo[]>(localFirmLogos);

  useEffect(() => {
    let active = true;

    const loadFirmLogos = async () => {
      const { data, error } = await supabase
        .from("discounts")
        .select("id,partner_name,logo_url")
        .not("logo_url", "is", null)
        .order("created_at", { ascending: false });

      if (!active || error) return;
      setFirms(mergeFirmLogos(data ?? []));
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
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">
          CODE: TRADR
        </span>
      </div>
    </aside>
  );
};
