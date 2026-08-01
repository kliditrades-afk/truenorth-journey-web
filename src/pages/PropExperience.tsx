import { useEffect, useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Clock, ExternalLink, Radar, ShieldCheck, Gauge, Zap, HeartPulse, ScrollText, Share2, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";

interface PropReview {
  id: string;
  prop_firm_name: string;
  logo_url?: string;
  rank: number;
  review: string;
  created_at: string;
  spreads_rating?: number;
  execution_speed_rating?: number;
  slippage_rating?: number;
  customer_support_rating?: number;
  payout_speed_rating?: number;
  rules_rating?: number;
  overall_rating?: number;
  payout_processing_days?: number;
  account_allocation_hours?: number;
  affiliate_link?: string;
}

const slugify = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const CopyLinkButton = ({ url }: { url: string }) => {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      className="metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-xs sm:text-sm"
      onClick={() => {
        navigator.clipboard.writeText(url).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-success" />
      ) : (
        <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 metallic-icon" />
      )}
      {copied ? "Copied!" : "Copy Link"}
    </Button>
  );
};

const CopyIconButton = ({ url }: { url: string }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      aria-label={copied ? "Copied" : "Copy link"}
      className="w-10 h-9 flex items-center justify-center border border-border hover:border-primary/50 hover:text-primary transition-colors text-muted-foreground"
      onClick={() => {
        navigator.clipboard.writeText(url).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
};

const PropExperience = () => {
  const [reviews, setReviews] = useState<PropReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const [highlightTier, setHighlightTier] = useState<"best" | "good" | "bad" | null>(null);
  const [pinnedTier, setPinnedTier] = useState<"best" | "good" | "bad" | null>(null);
  const activeTier = pinnedTier ?? highlightTier;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from('prop_reviews')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setReviews(data || []);
      } catch (error) {
        console.error('Error fetching prop reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const renderRatingBar = (rating: number, label: string, icon: React.ReactNode) => {
    const filled = Math.round(rating);
    return (
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] tabular-nums">
        <span className="flex items-center gap-1.5 text-muted-foreground uppercase tracking-[0.08em] truncate">
          {icon}
          {label.toLowerCase()}
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-muted-foreground/60" aria-hidden="true">
            [{"█".repeat(filled)}{"·".repeat(5 - filled)}]
          </span>
          <span className="text-foreground">{rating.toFixed(1)}</span>
        </span>
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRankColor = (rank: number) => {
    if (rank >= 4) return "text-success";
    if (rank >= 3) return "text-warning";
    return "text-destructive";
  };

  const getRankLabel = (rank: number) => {
    if (rank >= 4.5) return "Excellent";
    if (rank >= 3.5) return "Good";
    if (rank >= 2.5) return "Average";
    if (rank >= 1.5) return "Poor";
    return "Terrible";
  };

  const getStatus = (rank: number) => {
    if (rank >= 4)
      return {
        tier: "best" as const,
        label: "RELIABLE",
        text: "text-success",
        marker: "▪",
        system: "OPTIMAL",
        tooltip: "RELIABLE. Overall rating ≥ 4.0/5. Consistent execution, fair rules, on-time payouts.",
        systemTooltip: "OPTIMAL — all reviewed dimensions (spreads, execution, payout, rules) performed as expected.",
      };
    if (rank >= 2.5)
      return {
        tier: "good" as const,
        label: "MIXED",
        text: "text-warning",
        marker: "▪",
        system: "DEGRADED",
        tooltip: "MIXED. Overall rating 2.5 – 3.9/5. Usable, but expect friction in one or more areas.",
        systemTooltip: "DEGRADED — one or more dimensions underperformed. Trade with awareness of the trade-offs.",
      };
    return {
      tier: "bad" as const,
      label: "UNRELIABLE",
      text: "text-destructive",
      marker: "▪",
      system: "CRITICAL",
      tooltip: "UNRELIABLE. Overall rating < 2.5/5. Significant issues encountered — not recommended.",
      systemTooltip: "CRITICAL — material failures in execution, rules, or payouts. Steer clear.",
    };
  };

  const getPayoutTooltip = (days: number | null | undefined) => {
    if (days == null) return "No verified payout window on file for this firm.";
    if (days === 0) return "Same-day payout — funds released within hours of request. Elite tier.";
    if (days <= 1) return "≤ 1 day — near-instant payout processing. Best-in-class cash flow.";
    if (days <= 3) return `${days} day${days === 1 ? "" : "s"} — fast, industry-leading turnaround.`;
    if (days <= 7) return `${days} days — standard weekly cycle. Acceptable for most traders.`;
    if (days <= 14) return `${days} days — slower than average. Plan liquidity accordingly.`;
    return `${days} days — well above industry norm. Cash-flow risk; verify before scaling size.`;
  };

  const asciiRating = (rank: number) => {
    const filled = Math.round(rank);
    return "[" + "*".repeat(filled) + "-".repeat(Math.max(0, 5 - filled)) + "]";
  };

  const shortId = (id: string) =>
    id.replace(/-/g, "").slice(0, 8).toUpperCase();

  const filteredAndSortedReviews = useMemo(() => {
    return reviews
      .filter((review) => {
        const matchesSearch =
          review.prop_firm_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          review.review.toLowerCase().includes(searchQuery.toLowerCase());
        const effectiveRating = Math.round(review.overall_rating || review.rank);
        const matchesRating =
          filterRating === "all" || effectiveRating === parseInt(filterRating);
        return matchesSearch && matchesRating;
      })
      .sort((a, b) => {
        const ratingA = a.overall_rating || a.rank;
        const ratingB = b.overall_rating || b.rank;
        
        switch (sortBy) {
          case "rating-desc":
            return ratingB - ratingA;
          case "rating-asc":
            return ratingA - ratingB;
          case "name-asc":
            return a.prop_firm_name.localeCompare(b.prop_firm_name);
          case "name-desc":
            return b.prop_firm_name.localeCompare(a.prop_firm_name);
          case "date-desc":
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          case "date-asc":
            return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          default:
            return 0;
        }
      });
  }, [reviews, searchQuery, filterRating, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <SystemStatusBar />
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-primary/20 border-t-primary mx-auto mb-4" />
          <p className="text-muted-foreground font-mono text-sm">Loading prop firm experiences...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Honest Prop Firm Reviews & Ratings from a Funded Trader | truenorthtradr</title>
        <meta name="description" content="Unbiased prop firm reviews and ratings based on personal trading experience. Compare spreads, execution speed, payout processing, slippage, and customer support across top prop firms." />
        <link rel="canonical" href="https://truenorthtradr.com/prop-experience" />
        <meta property="og:title" content="Honest Prop Firm Reviews & Ratings | truenorthtradr" />
        <meta property="og:description" content="Unbiased prop firm reviews based on personal trading experience. Compare spreads, execution, payouts, and support." />
        <meta property="og:url" content="https://truenorthtradr.com/prop-experience" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Honest Prop Firm Reviews & Ratings | truenorthtradr" />
        <meta name="twitter:description" content="Unbiased prop firm reviews based on personal trading experience. Compare spreads, execution, payouts, and support." />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Honest Prop Firm Reviews from a Funded Trader",
            "description": "Unbiased prop firm reviews and ratings based on personal experience. Compare spreads, execution speed, payout processing, and customer support.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/prop-experience" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Prop Firm Reviews", "item": "https://truenorthtradr.com/prop-experience" }
            ]
          })}
        </script>
      </Helmet>
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <SystemStatusBar />
      <Navigation />
      
      {/* Spacer */}
      <div className="h-[78px]"></div>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header — Blueprint Terminal */}
        <header className="mb-8 sm:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// PROP FIRM INTEL</span>
          <div className="flex items-center gap-3 mt-2 mb-4">
            <Radar className="w-6 h-6 text-primary flex-shrink-0" />
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
              Prop <span className="metallic-accent">Experience</span>
            </h1>
          </div>
          <div className="w-16 h-[0.5px] bg-primary mb-4" />
          <p className="text-sm text-muted-foreground max-w-2xl font-body">
            Honest reviews of proprietary trading firms based on personal experience.
          </p>
        </header>

        {/* Filters and Search */}
        <div className="max-w-6xl mx-auto mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by firm name or review content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 metallic-surface"
              />
            </div>

            {/* Filter by Rating */}
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger className="w-full sm:w-[180px] metallic-surface">
                <SlidersHorizontal className="w-4 h-4 mr-2 metallic-icon" />
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4 Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="2">2 Stars</SelectItem>
                <SelectItem value="1">1 Star</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[180px] metallic-surface">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Newest First</SelectItem>
                <SelectItem value="date-asc">Oldest First</SelectItem>
                <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
                <SelectItem value="rating-asc">Rating: Low to High</SelectItem>
                <SelectItem value="name-asc">Name: A to Z</SelectItem>
                <SelectItem value="name-desc">Name: Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results count + interactive legend */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] font-mono">
            <div className="text-muted-foreground tabular-nums">
              Showing <span className="text-foreground">{filteredAndSortedReviews.length}</span> of{" "}
              <span className="text-foreground">{reviews.length}</span> reviews
              {pinnedTier && (
                <button
                  type="button"
                  onClick={() => setPinnedTier(null)}
                  className="ml-3 uppercase tracking-[0.15em] text-[10px] text-muted-foreground hover:text-foreground underline underline-offset-4"
                >
                  clear filter
                </button>
              )}
            </div>
            <TooltipProvider delayDuration={150}>
              <div
                role="group"
                aria-label="Rating tier legend. Hover or click to highlight matching cards."
                className="flex flex-wrap items-center gap-x-2 gap-y-1 uppercase tracking-[0.15em] text-[10px]"
              >
                <span className="text-muted-foreground/60 pr-1">// LEGEND</span>
                {([
                  { tier: "best", label: "RELIABLE", color: "text-success", desc: "Rating ≥ 4.0 · OPTIMAL. Consistent execution and on-time payouts." },
                  { tier: "good", label: "MIXED", color: "text-warning", desc: "Rating 2.5 – 3.9 · DEGRADED. Usable, but with friction in one or more areas." },
                  { tier: "bad",  label: "UNRELIABLE",  color: "text-destructive", desc: "Rating < 2.5 · CRITICAL. Material failures — not recommended." },
                ] as const).map((item) => {
                  const active = activeTier === item.tier;
                  return (
                    <Tooltip key={item.tier}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-pressed={pinnedTier === item.tier}
                          aria-label={`Highlight ${item.label} tier cards. ${item.desc}`}
                          onMouseEnter={() => setHighlightTier(item.tier)}
                          onMouseLeave={() => setHighlightTier(null)}
                          onFocus={() => setHighlightTier(item.tier)}
                          onBlur={() => setHighlightTier(null)}
                          onClick={() =>
                            setPinnedTier((prev) => (prev === item.tier ? null : item.tier))
                          }
                          className={`flex items-center gap-1.5 px-2 py-1 border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                            active
                              ? "border-foreground/40 text-foreground bg-muted/40"
                              : "border-border/60 text-muted-foreground hover:text-foreground hover:border-foreground/30"
                          }`}
                        >
                          <span className={item.color} aria-hidden>▪</span>
                          <span>[ {item.label} ]</span>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="bottom"
                        className="max-w-[260px] font-mono text-[11px] bg-popover text-popover-foreground border border-border"
                      >
                        {item.desc}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </TooltipProvider>
          </div>
        </div>

        {/* Reviews Grid */}
        {filteredAndSortedReviews.length > 0 ? (
          <TooltipProvider delayDuration={100}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto font-mono">
            {filteredAndSortedReviews.map((review, index) => {
              const effectiveRating = review.overall_rating || review.rank;
              const roundedRating = Math.round(effectiveRating);
              const status = getStatus(effectiveRating);
              const dimmed = activeTier != null && activeTier !== status.tier;
              const highlighted = activeTier != null && activeTier === status.tier;

              return (
                <Card 
                  id={`review-card-${review.id}`}
                  key={review.id} 
                  data-tier={status.tier}
                  className={`relative bg-card border card-entrance will-change-transform overflow-hidden rounded-none transition-opacity ${
                    highlighted ? "border-foreground/40" : "border-border"
                  } ${dimmed ? "opacity-30" : "opacity-100"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Terminal header bar */}
                  <div className="border-b border-border bg-muted/20 px-3 sm:px-4 py-1.5 flex justify-between items-center gap-3 text-[10px] leading-none tracking-[0.18em] text-muted-foreground uppercase font-mono tabular-nums">
                    <span className="flex items-center gap-2 truncate">
                      <span className="text-muted-foreground/50">ENTRY_LOG</span>
                      <span className="text-border">//</span>
                      <span className="text-foreground/70">{shortId(review.id)}</span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span className={`text-[9px] ${status.text}`}>● {status.tier.toUpperCase()}</span>
                      <span className="flex gap-1">
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="w-1 h-1 rounded-full bg-border" />
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-row">
                    {/* Rating Panel - slides in from left (GPU-accelerated) */}
                    <div
                      style={{
                        width: expandedReviewId === review.id ? undefined : '0px',
                        overflow: 'hidden',
                        transition: 'width 0s linear ' + (expandedReviewId === review.id ? '0s' : '300ms'),
                      }}
                      className={`flex-shrink-0 ${
                        expandedReviewId === review.id
                          ? 'w-[180px] sm:w-[260px]'
                          : ''
                      }`}
                    >
                      <div
                        style={{
                          transform: expandedReviewId === review.id ? 'translateX(0)' : 'translateX(-100%)',
                          opacity: expandedReviewId === review.id ? 1 : 0,
                          transition: 'transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease-out',
                          willChange: 'transform, opacity',
                        }}
                      >
                      <div className="w-[180px] sm:w-[260px] p-3 sm:p-4 border-r border-border/50 space-y-3 h-full font-mono">
                        {/* Rating header */}
                        <div className="flex items-baseline justify-between border-b border-dashed border-border pb-1.5">
                          <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                            // rating_matrix
                          </span>
                          <span className="text-[9px] text-muted-foreground/60">5.0 max</span>
                        </div>

                        {/* Overall Rating */}
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground mb-0.5">overall</p>
                            <p className="text-xl sm:text-2xl font-bold tabular-nums leading-none text-foreground">
                              {(review.overall_rating || review.rank).toFixed(1)}
                              <span className="text-xs text-muted-foreground">/5.0</span>
                            </p>
                          </div>
                          <span className="text-[10px] text-muted-foreground/60 pb-0.5" aria-hidden="true">
                            [{"█".repeat(Math.round(review.overall_rating || review.rank))}
                            {"·".repeat(5 - Math.round(review.overall_rating || review.rank))}]
                          </span>
                        </div>

                        <div className="border-b border-dashed border-border" />

                        {/* Detailed Ratings */}
                        <div className="space-y-1.5">
                          {review.spreads_rating && renderRatingBar(review.spreads_rating, "Spreads", <Gauge className="w-2.5 h-2.5 metallic-icon" />)}
                          {review.execution_speed_rating && renderRatingBar(review.execution_speed_rating, "Execution", <Zap className="w-2.5 h-2.5 metallic-icon" />)}
                          {review.slippage_rating && renderRatingBar(review.slippage_rating, "Slippage", <HeartPulse className="w-2.5 h-2.5 metallic-icon" />)}
                          {review.customer_support_rating && renderRatingBar(review.customer_support_rating, "Support", <ShieldCheck className="w-2.5 h-2.5 metallic-icon" />)}
                          {review.payout_speed_rating && renderRatingBar(review.payout_speed_rating, "Payout", <Clock className="w-2.5 h-2.5 metallic-icon" />)}
                          {review.rules_rating && renderRatingBar(review.rules_rating, "Rules", <ScrollText className="w-2.5 h-2.5 metallic-icon" />)}
                        </div>

                        {/* CTA */}
                        {review.affiliate_link && (
                          <Button
                            className="w-full metallic-surface border border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-[9px] sm:text-xs h-7"
                            size="sm"
                            onClick={() => window.open(review.affiliate_link, '_blank')}
                          >
                            <ExternalLink className="mr-1 h-2.5 w-2.5 metallic-icon" />
                            Trade with {review.prop_firm_name}
                          </Button>
                        )}

                        {/* Hide Rating Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-[9px] sm:text-xs h-7"
                          onClick={() => setExpandedReviewId(null)}
                        >
                          <Gauge className="mr-1 h-2.5 w-2.5 metallic-icon" />
                          Hide Rating
                        </Button>
                      </div>
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="flex-1 min-w-0">
                      <CardContent className="p-5 sm:p-6 border-l border-border">
                        {/* Header */}
                        <div className="flex justify-between items-start gap-3 mb-5 sm:mb-6">
                          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            {review.logo_url ? (
                              <img
                                src={review.logo_url}
                                alt={`${review.prop_firm_name} logo`}
                                className="w-10 h-10 sm:w-12 sm:h-12 object-contain flex-shrink-0 bg-muted border border-border p-1"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              />
                            ) : (
                              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-muted border border-border flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-bold text-muted-foreground">
                                  {review.prop_firm_name.slice(0, 2).toUpperCase()}
                                </span>
                              </div>
                            )}
                            <div className="min-w-0">
                              <h3 className="text-foreground text-sm sm:text-base font-bold tracking-tight uppercase truncate">
                                {review.prop_firm_name}
                              </h3>
                              <dl className="text-[10px] text-muted-foreground grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 mt-1.5 font-mono tabular-nums leading-tight">
                                <dt className="text-muted-foreground/60">RATING</dt>
                                <dd className="text-foreground/80">{asciiRating(effectiveRating)} <span className="text-muted-foreground/70">{effectiveRating.toFixed(1)}/5</span></dd>
                                <dt className="text-muted-foreground/60">LOGGED</dt>
                                <dd className="uppercase text-foreground/80 truncate">{formatDate(review.created_at)}</dd>
                              </dl>
                            </div>
                          </div>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                aria-label={`Status: ${status.label}. ${status.tooltip}`}
                                className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold ${status.text} whitespace-nowrap hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary px-1.5 py-0.5 -m-0.5 cursor-help`}
                              >
                                <span aria-hidden>{status.marker}</span>
                                <span>[ {status.label} ]</span>
                              </button>
                            </TooltipTrigger>
                            <TooltipContent side="left" className="max-w-[260px] font-mono text-[11px] bg-popover text-popover-foreground border border-border">
                              {status.tooltip}
                            </TooltipContent>
                          </Tooltip>
                        </div>

                        {/* Quote */}
                        <div className="relative mb-6 pl-4 py-2 border-l border-border">
                          <div className="absolute -left-1 top-0 w-2 h-2 bg-card border-l border-t border-border" />
                          <div className="absolute -left-1 bottom-0 w-2 h-2 bg-card border-l border-b border-border" />
                          <p className="text-foreground/85 text-[13px] sm:text-sm leading-relaxed italic font-body">
                            "{review.review}"
                          </p>
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-6 py-3 border-y border-border text-[10px] tracking-[0.15em] font-mono tabular-nums">
                          <div className="flex flex-col gap-1">
                            <span className="text-muted-foreground/70 uppercase">PAYOUT_SPEED</span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  type="button"
                                  className="text-left text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-help inline-flex items-baseline gap-1 w-fit"
                                  aria-label={`Payout speed: ${
                                    review.payout_processing_days != null
                                      ? `${review.payout_processing_days} days`
                                      : "not available"
                                  }. ${getPayoutTooltip(review.payout_processing_days)}`}
                                >
                                  <span className="text-sm font-semibold">
                                    {review.payout_processing_days != null ? review.payout_processing_days : "—"}
                                  </span>
                                  <span className="text-[9px] text-muted-foreground uppercase">
                                    {review.payout_processing_days != null ? "DAYS" : ""}
                                  </span>
                                </button>
                              </TooltipTrigger>
                              <TooltipContent side="top" className="max-w-[260px] font-mono text-[11px] bg-popover text-popover-foreground border border-border">
                                {getPayoutTooltip(review.payout_processing_days)}
                              </TooltipContent>
                            </Tooltip>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-muted-foreground/70 uppercase">SYSTEM_STATUS</span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  type="button"
                                  className={`text-left ${status.text} hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-help inline-flex items-center gap-1.5 w-fit`}
                                  aria-label={`System status: ${status.system}. ${status.systemTooltip}`}
                                >
                                  <span aria-hidden>{status.marker}</span>
                                  <span className="text-sm font-semibold tracking-[0.1em]">{status.system}</span>
                                </button>
                              </TooltipTrigger>
                              <TooltipContent side="top" className="max-w-[260px] font-mono text-[11px] bg-popover text-popover-foreground border border-border">
                                {status.systemTooltip}
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-2">
                          {expandedReviewId !== review.id && (
                            <button
                              className="flex-1 min-w-[160px] group relative px-4 py-2 text-[10px] font-bold border border-border hover:border-primary/50 hover:text-primary transition-colors bg-muted/20 uppercase tracking-wider text-muted-foreground"
                              onClick={() => {
                                setExpandedReviewId(review.id);
                                setTimeout(() => {
                                  const el = document.getElementById(`review-card-${review.id}`);
                                  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                }, 300);
                              }}
                            >
                              VIEW_DETAILED_RATING
                            </button>
                          )}
                          <button
                            aria-label="Share on X"
                            className="w-10 h-9 flex items-center justify-center border border-border hover:border-primary/50 hover:text-primary transition-colors text-muted-foreground"
                            onClick={() => {
                              const reviewSlug = slugify(review.prop_firm_name);
                              const shareUrl = `https://truenorthtradr.com/prop-experience/${reviewSlug}`;
                              const text = `${review.prop_firm_name} Review — ${effectiveRating.toFixed(1)}/5 (${getRankLabel(effectiveRating)})\n\nCheck out my honest prop firm review 👇`;
                              window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`, "_blank", "noopener,noreferrer");
                            }}
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <CopyIconButton
                            url={`https://truenorthtradr.com/prop-experience/${slugify(review.prop_firm_name)}`}
                          />
                        </div>
                      </CardContent>
                    </div>
                  </div>
                  {/* Terminal footer */}
                  <div className="px-4 py-2 bg-muted/10 flex justify-between items-center border-t border-border">
                    <div className="text-[9px] text-muted-foreground/70 tracking-[0.2em] font-mono uppercase">
                      PROP_INTEL_PROTOCOL
                    </div>
                    <div className="h-px flex-1 mx-4 bg-border" />
                    <div className="text-[9px] text-muted-foreground font-mono">
                      LN_{String(index + 1).padStart(3, "0")}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          </TooltipProvider>
        ) : reviews.length > 0 ? (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Reviews Found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search query.
            </p>
            <Button
              variant="outline"
              className="metallic-surface border-primary/30 hover:border-primary/60"
              onClick={() => {
                setSearchQuery("");
                setFilterRating("all");
                setSortBy("date-desc");
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Reviews Available</h3>
            <p className="text-muted-foreground">
              Check back soon for detailed prop firm reviews and experiences.
            </p>
          </div>
        )}
      </main>

      <Footer />
      <MobileCommandDock />
    </div>
    </>
  );
};

export default PropExperience;
