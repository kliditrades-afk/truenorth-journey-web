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
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { AlertTriangle, Search, TrendingDown, ArrowLeft, ShieldAlert, Skull, Ban } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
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
        <Navigation />
        <main className="pt-20">
          <div className="container mx-auto px-6 py-20">
            <div className="text-center">
              <div className="animate-pulse">
                <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
                <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
              </div>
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
            "description": "A list of predatory and questionable prop firm rules that can hurt your trading success. Know what to watch out for before signing up.",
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
    <div className="min-h-screen bg-background grid-bg-subtle">
      <Navigation />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 animate-fade-in">
            <div className="flex flex-col items-center gap-4 mb-6">
              <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-all duration-200 hover:gap-3 group">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                <span className="hidden sm:block">Back to Home</span>
                <span className="sm:hidden">Back</span>
              </Link>
              <Badge variant="destructive" className="text-sm px-4 py-2 metallic-surface border-destructive/40">
                <ShieldAlert className="w-4 h-4 mr-2 metallic-icon" />
                Predatory Rules
              </Badge>
            </div>
            <div className="inline-flex items-center gap-3 mb-4">
              <Skull className="w-7 h-7 metallic-icon" />
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                Bad Prop <span className="metallic-accent">Rules</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Watch out for these questionable rules that can hurt your trading success
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search by firm name, rule, or disadvantage..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-base metallic-surface"
              />
            </div>
          </div>

          {/* Rules List */}
          {filteredRules.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingDown className="w-12 h-12 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No Rules Found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                {searchQuery ? "Try adjusting your search query." : "No bad prop rules have been added yet."}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 max-w-5xl mx-auto">
              {filteredRules.map((rule, index) => (
                <Card 
                  key={rule.id} 
                  className="metallic-surface shadow-card hover:shadow-elegant border-destructive/20 hover:border-destructive/40 transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Firm Logo */}
                      {rule.firm_logo && (
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden border border-border">
                            <img 
                              src={rule.firm_logo}
                              alt={`${rule.firm_name} logo`}
                              className="w-full h-full object-contain p-2 bg-background"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex-1 space-y-4">
                        {/* Firm Name */}
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-xl font-bold text-foreground">{rule.firm_name}</h3>
                          <Badge variant="destructive" className="shrink-0 metallic-surface border-destructive/40">
                            <Ban className="w-3 h-3 mr-1 metallic-icon" />
                            Warning
                          </Badge>
                        </div>

                        {/* Bad Rule */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                            <AlertTriangle className="w-3.5 h-3.5 metallic-icon" />
                            Bad Rule
                          </h4>
                          <p className="text-base text-foreground leading-relaxed">
                            {rule.bad_rule}
                          </p>
                        </div>

                        {/* Disadvantage */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                            <TrendingDown className="w-3.5 h-3.5 metallic-icon" />
                            Why This Hurts You
                          </h4>
                          <p className="text-base text-destructive leading-relaxed">
                            {rule.disadvantage}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
