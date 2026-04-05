import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, SlidersHorizontal, Clock, ExternalLink, Radar, ShieldCheck, Gauge, Zap, HeartPulse, ScrollText, Share2, Copy, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navigation } from "@/components/Navigation";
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

const PropExperience = () => {
  const [reviews, setReviews] = useState<PropReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);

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
    const percentage = (rating / 5) * 100;
    return (
      <div className="space-y-1 sm:space-y-2">
        <div className="flex justify-between text-[11px] sm:text-sm">
          <span className="text-muted-foreground flex items-center gap-1 sm:gap-2">{icon}{label}</span>
          <span className="font-medium metallic-accent">{rating.toFixed(1)}/5</span>
        </div>
        <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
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

  const getBorderColor = (rank: number) => {
    if (rank >= 4) return "border-l-success";
    if (rank >= 3) return "border-l-warning";
    return "border-l-destructive";
  };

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
      <div className="min-h-screen bg-background flex items-center justify-center page-transition">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary mx-auto mb-4 animate-spin"></div>
          <p className="text-muted-foreground animate-fade-in">Loading prop firm experiences...</p>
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
    <div className="min-h-screen bg-background page-transition grid-bg-subtle">
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20"></div>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Radar className="w-6 h-6 metallic-icon" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Prop <span className="metallic-accent">Experience</span>
            </h1>
          </div>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Best, Good, Bad, and Worst Experiences
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Honest reviews of proprietary trading firms based on personal experience
          </p>
        </div>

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

          {/* Results count */}
          <div className="text-sm text-muted-foreground text-center sm:text-left">
            Showing {filteredAndSortedReviews.length} of {reviews.length} reviews
          </div>
        </div>

        {/* Reviews Grid */}
        {filteredAndSortedReviews.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {filteredAndSortedReviews.map((review, index) => {
              const effectiveRating = review.overall_rating || review.rank;
              const roundedRating = Math.round(effectiveRating);
              
              return (
                <Card 
                  id={`review-card-${review.id}`}
                  key={review.id} 
                  className={`metallic-surface shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 card-entrance will-change-transform border-l-4 ${getBorderColor(roundedRating)} overflow-hidden`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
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
                      <div className="w-[180px] sm:w-[260px] p-3 sm:p-4 border-r border-border/50 space-y-2 sm:space-y-3 h-full">
                        {/* Overall Rating */}
                        <div className="text-center p-2 sm:p-3 bg-muted/50 rounded-md metallic-surface">
                          <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5">Overall Rating</p>
                          <p className="text-lg sm:text-2xl font-bold metallic-accent">
                            {(review.overall_rating || review.rank).toFixed(1)}
                            <span className="text-xs sm:text-sm text-muted-foreground">/5.0</span>
                          </p>
                          <div className="flex justify-center gap-0.5 mt-1">
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <div
                                key={dot}
                                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                                  dot <= Math.round(review.overall_rating || review.rank)
                                    ? "bg-primary"
                                    : "bg-secondary"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Detailed Ratings */}
                        <div className="space-y-1.5 sm:space-y-2">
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
                      <CardContent className="p-4 sm:p-6 md:p-8">
                        {/* Header */}
                        <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                          {review.logo_url ? (
                            <img 
                              src={review.logo_url} 
                              alt={`${review.prop_firm_name} logo`}
                              className="w-14 h-14 sm:w-20 sm:h-20 object-contain rounded-lg flex-shrink-0 bg-background p-1.5 sm:p-2"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-2xl sm:text-3xl font-bold text-primary">
                                {review.prop_firm_name.charAt(0)}
                              </span>
                            </div>
                          )}
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-2 sm:mb-3">
                              {review.prop_firm_name}
                            </h3>
                            <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-1.5 sm:mb-2">
                              <div className="flex gap-0.5 sm:gap-1">
                                {[1, 2, 3, 4, 5].map((dot) => (
                                  <div
                                    key={dot}
                                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                                      dot <= roundedRating
                                        ? "bg-primary scale-110"
                                        : "bg-secondary"
                                    }`}
                                  />
                                ))}
                              </div>
                              <Badge 
                                variant="secondary" 
                                className={`font-semibold text-[10px] sm:text-xs ${getRankColor(effectiveRating)}`}
                              >
                                {effectiveRating.toFixed(1)}/5 - {getRankLabel(effectiveRating)}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(review.created_at)}
                            </p>
                          </div>
                        </div>

                        {/* Timing Info */}
                        {(review.payout_processing_days || review.account_allocation_hours) && (
                          <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm flex-wrap">
                            {review.payout_processing_days && (
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 metallic-icon" />
                                <span>Payout: {review.payout_processing_days} days</span>
                              </div>
                            )}
                            {review.account_allocation_hours && (
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 metallic-icon" />
                                <span>Allocation: {review.account_allocation_hours} hours</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Review Content */}
                        <div className="relative p-3 sm:p-5 bg-muted/30 rounded-lg border border-border/50 mb-3 sm:mb-4">
                          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 text-3xl sm:text-4xl text-primary/20 leading-none">"</div>
                          <p className="text-foreground/90 leading-relaxed italic pl-5 sm:pl-6 text-sm sm:text-base">
                            {review.review}
                          </p>
                          <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 text-3xl sm:text-4xl text-primary/20 leading-none">"</div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          {expandedReviewId !== review.id && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-xs sm:text-sm"
                              onClick={() => {
                                setExpandedReviewId(review.id);
                                setTimeout(() => {
                                  const el = document.getElementById(`review-card-${review.id}`);
                                  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                }, 300);
                              }}
                            >
                              <Gauge className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 metallic-icon" />
                              View Detailed Rating
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-xs sm:text-sm"
                            onClick={() => {
                              const reviewSlug = slugify(review.prop_firm_name);
                              const shareUrl = `https://truenorthtradr.com/prop-experience/${reviewSlug}`;
                              const text = `${review.prop_firm_name} Review — ${effectiveRating.toFixed(1)}/5 (${getRankLabel(effectiveRating)})\n\nCheck out my honest prop firm review 👇`;
                              window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`, "_blank", "noopener,noreferrer");
                            }}
                          >
                            <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 metallic-icon" />
                            X
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="metallic-surface border-[#5865F2]/30 hover:border-[#5865F2]/60 hover:shadow-glow transition-all duration-300 text-xs sm:text-sm"
                            onClick={() => {
                              const reviewSlug = slugify(review.prop_firm_name);
                              const shareUrl = `https://truenorthtradr.com/prop-experience/${reviewSlug}`;
                              const ratingText = `${effectiveRating.toFixed(1)}/5 (${getRankLabel(effectiveRating)})`;
                              const body = JSON.stringify({
                                content: `**${review.prop_firm_name}** — ${ratingText}\n${review.review.substring(0, 200)}${review.review.length > 200 ? '...' : ''}\n\n🔗 ${shareUrl}`,
                              });
                              fetch(`https://onfotpisnbedjftazrmi.supabase.co/functions/v1/discord-notify`, {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  direct_message: true,
                                  content: `**${review.prop_firm_name}** — ${ratingText}\n${review.review.substring(0, 200)}${review.review.length > 200 ? '...' : ''}\n\n🔗 ${shareUrl}`,
                                  embed: {
                                    title: `${review.prop_firm_name} Review`,
                                    description: review.review.substring(0, 300),
                                    color: effectiveRating >= 4 ? 0x22c55e : effectiveRating >= 3 ? 0xf59e0b : 0xef4444,
                                    fields: [
                                      { name: "Rating", value: ratingText, inline: true },
                                      ...(review.payout_processing_days ? [{ name: "Payout", value: `${review.payout_processing_days} days`, inline: true }] : []),
                                    ],
                                    url: shareUrl,
                                    thumbnail: review.logo_url ? { url: review.logo_url } : undefined,
                                    footer: { text: "truenorthtradr • Prop Experience" },
                                  },
                                }),
                              }).then(() => {
                                // Could add a toast here
                              }).catch(console.error);
                            }}
                          >
                            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                            </svg>
                            Discord
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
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
    </div>
    </>
  );
};

export default PropExperience;
