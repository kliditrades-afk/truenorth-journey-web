import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Shield, Star, AlertTriangle, Building2, Cpu, Clock, Users } from "lucide-react";

interface Discount {
  id: string;
  slug: string | null;
  partner_name: string;
  logo_url: string | null;
  affiliate_link: string;
  promo_code: string;
  description: string | null;
  ceo: string | null;
  team: string | null;
  founded_date: string | null;
  tech_stack: string | null;
  avg_payout_wait: string | null;
  trustpilot_rating: number | null;
  trustpilot_status: string | null;
  trustpilot_url: string | null;
  propfirmmatch_rating: number | null;
  propfirmmatch_status: string | null;
  propfirmmatch_url: string | null;
  critical_rules: string[] | null;
}

const TrustCell = ({ label, rating, status, url }: { label: string; rating: number | null; status: string | null; url: string | null }) => {
  const missing = rating == null && !status;
  return (
    <div className="border border-border p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">// {label}</div>
      {missing ? (
        <div className="font-mono text-xs text-muted-foreground">Not listed</div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-primary" />
            <span className="font-mono text-2xl font-bold text-foreground">{rating ?? "—"}</span>
            <span className="font-mono text-[10px] text-muted-foreground">/ 5</span>
          </div>
          {status && <div className="font-mono text-[10px] uppercase tracking-wider text-foreground">{status}</div>}
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 mt-2 font-mono text-[10px] uppercase text-primary hover:underline">
              View source <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </>
      )}
    </div>
  );
};

const DataRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string | null }) => (
  <div className="flex items-start gap-3 py-3 border-b border-border/40 last:border-b-0">
    <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
    <div className="flex-1 min-w-0">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
      <div className="font-mono text-sm text-foreground break-words">{value || <span className="text-muted-foreground">— not disclosed —</span>}</div>
    </div>
  </div>
);

export default function DiscountDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [firm, setFirm] = useState<Discount | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      setLoading(true);
      const { data } = await supabase.from("discounts").select("*").eq("slug", slug).maybeSingle();
      setFirm(data as Discount | null);
      setLoading(false);
    })();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar /><Navigation />
        <main className="pt-[78px] container mx-auto px-6 py-20 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          loading firm dossier...
        </main>
        <Footer />
      </div>
    );
  }

  if (!firm) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar /><Navigation />
        <main className="pt-[78px] container mx-auto px-6 py-20 text-center">
          <h1 className="font-mono text-xl mb-4">Firm Not Found</h1>
          <Button onClick={() => navigate("/discounts")} className="font-mono text-xs uppercase">
            <ArrowLeft className="w-3.5 h-3.5 mr-2" /> Back to Discounts
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const url = `https://truenorthtradr.com/discounts/${firm.slug}`;
  const desc = `${firm.partner_name} prop firm dossier — verified discount code ${firm.promo_code}, trust scores, founder, tech stack, payout wait times and critical rules to watch.`;

  return (
    <>
      <Helmet>
        <title>{firm.partner_name} — Prop Firm Dossier & Discount Code | truenorthtradr</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${firm.partner_name} — Prop Firm Dossier`} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        {firm.logo_url && <meta property="og:image" content={firm.logo_url} />}
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <div className="min-h-screen bg-background grid-bg-subtle pb-32 lg:pb-24">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[78px]">
          <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-5xl">
            <Link to="/discounts" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="w-3 h-3" /> ~/truenorthtradr/discounts/{firm.slug}
            </Link>

            {/* 1. Header & Brand Identity */}
            <header className="border border-border p-6 mb-8 metallic-surface">
              <div className="flex items-start gap-5 flex-wrap">
                {firm.logo_url && (
                  <div className="border border-border p-3 bg-card flex-shrink-0">
                    <img src={firm.logo_url} alt={`${firm.partner_name} logo`} className="w-20 h-20 object-contain" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// FIRM DOSSIER</span>
                  <h1 className="font-mono font-bold text-foreground mt-1" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                    {firm.partner_name}
                  </h1>
                  <div className="w-16 h-[0.5px] bg-primary my-3" />
                  {firm.description && <p className="text-sm text-muted-foreground font-body">{firm.description}</p>}
                  <div className="mt-3 inline-flex items-center gap-2 border border-dashed border-primary/40 px-3 py-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">PROMO</span>
                    <span className="font-mono text-base font-black text-[#0400cd] dark:text-[#4d6fff]">{firm.promo_code}</span>
                  </div>
                </div>
              </div>
            </header>

            {/* 2. Trust & Reputation Grid */}
            <section className="mb-8">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">// trust & reputation</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <TrustCell label="Trustpilot" rating={firm.trustpilot_rating} status={firm.trustpilot_status} url={firm.trustpilot_url} />
                <TrustCell label="Prop Firm Match" rating={firm.propfirmmatch_rating} status={firm.propfirmmatch_status} url={firm.propfirmmatch_url} />
              </div>
            </section>

            {/* 3. Technical & Operational Data */}
            <section className="mb-8 grid lg:grid-cols-2 gap-6">
              <div className="border border-border p-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">// foundation</h2>
                <DataRow icon={Users} label="CEO" value={firm.ceo} />
                <DataRow icon={Building2} label="Management / Team" value={firm.team} />
                <DataRow icon={Shield} label="Date of Establishment" value={firm.founded_date} />
              </div>
              <div className="border border-border p-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">// infrastructure</h2>
                <DataRow icon={Cpu} label="Tech Stack" value={firm.tech_stack} />
                <DataRow icon={Clock} label="Avg. Payout Wait" value={firm.avg_payout_wait} />
              </div>
            </section>

            {/* 4. Rules to Watch */}
            <section className="mb-8 border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">Rules to Watch</h2>
              </div>
              {firm.critical_rules && firm.critical_rules.length > 0 ? (
                <ul className="space-y-2">
                  {firm.critical_rules.map((rule, i) => (
                    <li key={i} className="flex gap-3 font-mono text-xs text-foreground border-b border-border/40 pb-2 last:border-b-0">
                      <span className="text-amber-500 font-bold">{String(i + 1).padStart(2, "0")}.</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-xs text-muted-foreground">No critical rules documented yet.</p>
              )}
            </section>
          </div>
        </main>

        {/* 5. Sticky CTA */}
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-40 border-t border-primary/40 bg-background/95 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 max-w-5xl">
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground truncate">
              <span className="text-foreground font-bold">{firm.partner_name}</span> // CODE: <span className="text-[#0400cd] dark:text-[#4d6fff] font-bold">{firm.promo_code}</span>
            </div>
            <Button
              onClick={() => window.open(firm.affiliate_link, "_blank")}
              className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider flex-shrink-0"
            >
              Use Code <ExternalLink className="w-3.5 h-3.5 ml-2" />
            </Button>
          </div>
        </div>

        <Footer />
        <MobileCommandDock />
      </div>
    </>
  );
}