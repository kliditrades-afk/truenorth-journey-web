import { useEffect, useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, SlidersHorizontal, Clock, ExternalLink, Radar, ShieldCheck, Gauge, Zap, HeartPulse, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";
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
                  key={review.id} 
                  className={`metallic-surface shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 card-entrance will-change-transform border-l-4 ${getBorderColor(roundedRating)} overflow-hidden`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 sm:p-8">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      {/* Logo */}
                      {review.logo_url ? (
                        <img 
                          src={review.logo_url} 
                          alt={`${review.prop_firm_name} logo`}
                          className="w-20 h-20 object-contain rounded-lg flex-shrink-0 bg-background p-2"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-3xl font-bold text-primary">
                            {review.prop_firm_name.charAt(0)}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                          {review.prop_firm_name}
                        </h3>
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <div
                                key={dot}
                                className={`w-2.5 h-2.5 rounded-full transition-all ${
                                  dot <= roundedRating
                                    ? "bg-primary scale-110"
                                    : "bg-secondary"
                                }`}
                              />
                            ))}
                          </div>
                          <Badge 
                            variant="secondary" 
                            className={`font-semibold ${getRankColor(effectiveRating)}`}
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
                      <div className="flex gap-4 mb-4 text-sm flex-wrap">
                        {review.payout_processing_days && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 metallic-icon" />
                            <span>Payout: {review.payout_processing_days} days</span>
                          </div>
                        )}
                        {review.account_allocation_hours && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 metallic-icon" />
                            <span>Allocation: {review.account_allocation_hours} hours</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-row gap-0">
                      {/* Rating Panel - slides in from left */}
                      <div
                        className={`transition-all duration-500 ease-in-out overflow-hidden ${
                          expandedReviewId === review.id
                            ? 'w-[200px] sm:w-[260px] opacity-100'
                            : 'w-0 opacity-0'
                        }`}
                      >
                        <div className="w-[200px] sm:w-[260px] p-3 sm:p-4 border-r border-border/50 space-y-2 sm:space-y-3">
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
                        </div>
                      </div>

                      {/* Review Content */}
                      <div className="flex-1 min-w-0">
                    <CardContent className="p-4 sm:p-6 md:p-8">
                    {/* Header */}
                    <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                      {/* Logo */}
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

                    {/* Action Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-xs sm:text-sm"
                      onClick={() => setExpandedReviewId(expandedReviewId === review.id ? null : review.id)}
                    >
                      <Gauge className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 metallic-icon" />
                      {expandedReviewId === review.id ? 'Hide Rating' : 'View Detailed Rating'}
                    </Button>
                    </CardContent>
                      </div>
                    </div>
                      size="sm"
                      className="w-full metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300"
                      onClick={() => setSelectedReview(review)}
                    >
                      <Gauge className="w-4 h-4 mr-2 metallic-icon" />
                      View Detailed Rating
                    </Button>
                  </CardContent>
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

      {/* Detailed Rating Dialog/Sheet */}
      <ResponsiveDialog open={!!selectedReview} onOpenChange={() => setSelectedReview(null)} className="sm:max-w-xl md:max-w-2xl p-2.5 sm:p-6">
        <DialogHeader className="space-y-0.5 sm:space-y-1.5">
          <DialogTitle className="flex items-center gap-2">
            {selectedReview?.logo_url && (
              <img 
                src={selectedReview.logo_url} 
                alt={`${selectedReview.prop_firm_name} logo`}
                className="w-7 h-7 sm:w-12 sm:h-12 object-contain rounded bg-background p-0.5 sm:p-1"
              />
            )}
            <span className="metallic-accent text-xs sm:text-base">{selectedReview?.prop_firm_name}</span>
          </DialogTitle>
          <DialogDescription className="text-[10px] sm:text-sm">
            Detailed ratings across key trading metrics
          </DialogDescription>
        </DialogHeader>

        {selectedReview && (
          <div className="space-y-2 sm:space-y-6 py-1 sm:py-4">
            {/* Overall Rating */}
            <div className="text-center p-2 sm:p-6 bg-muted/50 rounded-md sm:rounded-lg metallic-surface">
              <p className="text-[10px] sm:text-sm text-muted-foreground mb-0.5 sm:mb-2">Overall Rating</p>
              <p className="text-xl sm:text-4xl font-bold metallic-accent">
                {(selectedReview.overall_rating || selectedReview.rank).toFixed(1)}
                <span className="text-sm sm:text-xl text-muted-foreground">/5.0</span>
              </p>
              <div className="flex justify-center gap-1 mt-1 sm:mt-3">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div
                    key={dot}
                    className={`w-1.5 h-1.5 sm:w-3 sm:h-3 rounded-full ${
                      dot <= Math.round(selectedReview.overall_rating || selectedReview.rank)
                        ? "bg-primary"
                        : "bg-secondary"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Detailed Ratings */}
            <div className="space-y-1.5 sm:space-y-4">
              {selectedReview.spreads_rating && renderRatingBar(selectedReview.spreads_rating, "Spreads", <Gauge className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
              {selectedReview.execution_speed_rating && renderRatingBar(selectedReview.execution_speed_rating, "Execution", <Zap className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
              {selectedReview.slippage_rating && renderRatingBar(selectedReview.slippage_rating, "Slippage", <HeartPulse className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
              {selectedReview.customer_support_rating && renderRatingBar(selectedReview.customer_support_rating, "Support", <ShieldCheck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
              {selectedReview.payout_speed_rating && renderRatingBar(selectedReview.payout_speed_rating, "Payout", <Clock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
              {selectedReview.rules_rating && renderRatingBar(selectedReview.rules_rating, "Rules", <ScrollText className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 metallic-icon" />)}
            </div>

            {/* CTA Button */}
            {selectedReview.affiliate_link && (
              <Button
                className="w-full metallic-surface border border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300 text-[10px] sm:text-sm h-7 sm:h-9"
                size="sm"
                onClick={() => window.open(selectedReview.affiliate_link, '_blank')}
              >
                <ExternalLink className="mr-1.5 h-2.5 w-2.5 sm:h-4 sm:w-4 metallic-icon" />
                Trade with {selectedReview.prop_firm_name}
              </Button>
            )}
          </div>
        )}
      </ResponsiveDialog>
      <Footer />
    </div>
    </>
  );
};

export default PropExperience;
