import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface CertRow {
  payout_amount: number | null;
  challenge_account_spend: number | null;
}

/**
 * Live current PnL, mirroring DetailedStats:
 * currentPnL = totalPayouts - totalChallengeSpend (from the certificates table).
 */
export function useCurrentPnL() {
  const [pnl, setPnl] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchPnL = async () => {
      try {
        const { data, error } = await supabase
          .from("certificates")
          .select("payout_amount, challenge_account_spend");

        if (error || cancelled) return;

        const rows = (data || []) as CertRow[];
        const totalPayouts = rows.reduce((s, r) => s + (r.payout_amount || 0), 0);
        const totalSpend = rows.reduce((s, r) => s + (r.challenge_account_spend || 0), 0);
        setPnl(totalPayouts - totalSpend);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPnL();

    const channel = supabase
      .channel("certificates-pnl")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "certificates" },
        () => fetchPnL()
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return { pnl, loading };
}

/** Format PnL like "+$12,480" / "-$1,200". */
export function formatPnL(value: number): string {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}$${Math.abs(Math.round(value)).toLocaleString("en-US")}`;
}
