import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { AlertTriangle, Search, TrendingDown, ShieldAlert, Skull, Ban } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";

interface BadPropRule {
  id: string;
  firm_name: string;
  firm_logo: string | null;
  bad_rule: string;
  disadvantage: string;
  created_at: string;
}

export default function BadPropRules() {
  const [rules, setRules] = useState<BadPropRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      const { data, error } = await supabase
        .from("bad_prop_rules")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching bad prop rules:", error);
        return;
      }

      setRules((data || []) as BadPropRule[]);
    } catch (error) {
      console.error("Error fetching bad prop rules:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRules = rules.filter((rule) =>
    rule.firm_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rule.bad_rule.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rule.disadvantage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[110px]">
          <div className="container mx-auto px-6 py-20">
            <div className="text-center">
              <div className="h-8 bg-muted w-64 mx-auto mb-4" />
              <div className="h-4 bg-muted w-96 mx-auto" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Bad Prop Firm Rules to Avoid in 2026 | truenorthtradr</title>
        <meta name="description" content="A list of predatory and questionable prop firm rules that can hurt your trading success. Know what to watch out for before signing up with any prop firm." />
        <link rel="canonical" href="https://truenorthtradr.com/bad-prop-rules" />
        <meta property="og:title" content="Bad Prop Firm Rules to Avoid | truenorthtradr" />
        <meta property="og:description" content="Predatory prop firm rules that hurt traders. Know what to avoid before signing up." />
        <meta property="og:url" content="https://truenorthtradr.com/bad-prop-rules" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bad Prop Firm Rules to Avoid | truenorthtradr" />
        <meta name="twitter:description" content="Predatory prop firm rules that hurt traders. Know what to avoid before signing up." />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Bad Prop Firm Rules to Avoid",
            "description": "A list of predatory and questionable prop firm rules that can hurt your trading success.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/bad-prop-rules" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Bad Prop Firm Rules", "item": "https://truenorthtradr.com/bad-prop-rules" }
            ]
          })}
        </script>
      </Helmet>
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <SystemStatusBar />
      <Navigation />
      
      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
          {/* Header — Redacted Dossier Style */}
          <header className="mb-12 sm:mb-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// CLASSIFIED DOSSIER</span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <Skull className="w-6 h-6 text-destructive flex-shrink-0" />
              <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                Bad Prop <span className="metallic-accent">Rules</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-destructive mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl font-body">
              Watch out for these questionable rules that can hurt your trading success.
            </p>
          </header>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search by firm name, rule, or disadvantage..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-5 font-mono text-sm bg-card border-border"
              />
            </div>
          </div>

          {/* Rules List — Redacted Dossier */}
          {filteredRules.length === 0 ? (
            <div className="text-center py-12">
              <TrendingDown className="w-12 h-12 text-destructive mx-auto mb-4" />
              <h3 className="font-mono text-lg text-foreground mb-2">No Rules Found</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery ? "Try adjusting your search query." : "No bad prop rules have been added yet."}
              </p>
            </div>
          ) : (
            <div className="max-w-5xl space-y-0 border-l border-dashed border-destructive/30">
              {filteredRules.map((rule, index) => (
                <article 
                  key={rule.id} 
                  className="relative pl-6 py-6 border-b border-[var(--blueprint-hairline)] group"
                >
                  {/* Dossier entry marker */}
                  <div className="absolute left-[-4px] top-8 w-2 h-2 bg-destructive" />
                  
                  <div className="flex flex-col sm:flex-row gap-5">
                    {/* Firm Logo */}
                    {rule.firm_logo && (
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 border border-border overflow-hidden bg-background">
                          <img 
                            src={rule.firm_logo}
                            alt={`${rule.firm_name} logo`}
                            className="w-full h-full object-contain p-1.5"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-mono text-base font-bold text-foreground uppercase tracking-wider">{rule.firm_name}</h3>
                        <Badge variant="destructive" className="shrink-0 font-mono text-[9px] uppercase tracking-wider border-destructive/40 bg-destructive/10 text-destructive">
                          <Ban className="w-3 h-3 mr-1" />
                          FLAG
                        </Badge>
                      </div>

                      {/* Bad Rule */}
                      <div className="space-y-1">
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                          <AlertTriangle className="w-3 h-3 text-destructive" />
                          RULE
                        </h4>
                        <p className="text-sm text-foreground leading-relaxed font-body pl-5 border-l border-destructive/20">
                          {rule.bad_rule}
                        </p>
                      </div>

                      {/* Disadvantage */}
                      <div className="space-y-1">
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                          <ShieldAlert className="w-3 h-3 text-destructive" />
                          IMPACT
                        </h4>
                        <p className="text-sm text-destructive leading-relaxed font-body pl-5 border-l border-destructive/20">
                          {rule.disadvantage}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
    </>
  );
}
