import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, ExternalLink, Gauge, Zap, HeartPulse, ShieldCheck, ScrollText, Radar, Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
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

const PropReviewDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [review, setReview] = useState<PropReview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const { data, error } = await supabase
          .from("prop_reviews")
          .select("*");

        if (error) throw error;

        const matched = (data || []).find(
          (r: PropReview) => slugify(r.prop_firm_name) === slug
        );
        setReview(matched || null);
      } catch (err) {
        console.error("Error fetching review:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReview();
  }, [slug]);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const getRankLabel = (rank: number) => {
    if (rank >= 4.5) return "Excellent";
    if (rank >= 3.5) return "Good";
    if (rank >= 2.5) return "Average";
    if (rank >= 1.5) return "Poor";
    return "Terrible";
  };

  const getRankColor = (rank: number) => {
    if (rank >= 4) return "text-success";
    if (rank >= 3) return "text-warning";
    return "text-destructive";
  };

  const renderRatingBar = (rating: number, label: string, icon: React.ReactNode) => {
    const percentage = (rating / 5) * 100;
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-2">{icon}{label}</span>
          <span className="font-medium metallic-accent">{rating.toFixed(1)}/5</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  const getShareUrl = () =>
    `https://truenorthtradr.com/prop-experience/${slug}`;

  const handleTwitterShare = () => {
    if (!review) return;
    const effectiveRating = review.overall_rating || review.rank;
    const text = `${review.prop_firm_name} Review — ${effectiveRating.toFixed(1)}/5 (${getRankLabel(effectiveRating)})\n\nCheck out my honest prop firm review 👇`;
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(getShareUrl())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading review...</p>
        </div>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-20 container mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Review Not Found</h1>
          <p className="text-muted-foreground mb-6">This prop firm review could not be found.</p>
          <Link to="/prop-experience">
            <Button variant="outline" className="metallic-surface">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Reviews
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const effectiveRating = review.overall_rating || review.rank;
  const roundedRating = Math.round(effectiveRating);
  const pageTitle = `${review.prop_firm_name} Review — ${effectiveRating.toFixed(1)}/5 | truenorthtradr`;
  const pageDesc = `Honest ${review.prop_firm_name} review rated ${effectiveRating.toFixed(1)}/5. ${review.review.substring(0, 120)}...`;
  const pageUrl = getShareUrl();
  const pageImage = review.logo_url || "https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png";

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={pageImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={pageImage} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Review",
            "itemReviewed": {
              "@type": "Organization",
              "name": review.prop_firm_name,
              ...(review.logo_url ? { image: review.logo_url } : {}),
            },
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": effectiveRating.toFixed(1),
              "bestRating": "5",
            },
            "author": { "@type": "Person", "name": "truenorthtradr" },
            "reviewBody": review.review,
            "datePublished": review.created_at,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://truenorthtradr.com/" },
              { "@type": "ListItem", position: 2, name: "Prop Firm Reviews", item: "https://truenorthtradr.com/prop-experience" },
              { "@type": "ListItem", position: 3, name: review.prop_firm_name, item: pageUrl },
            ],
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background grid-bg-subtle">
        <Navigation />
        <div className="h-20" />

        <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-3xl">
          {/* Back + Share */}
          <div className="flex items-center justify-between mb-8 animate-fade-in">
            <Link to="/prop-experience" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-all group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              All Reviews
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="metallic-surface border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all"
              onClick={handleTwitterShare}
            >
              <Share2 className="w-4 h-4 mr-2 metallic-icon" />
              Share on X
            </Button>
          </div>

          {/* Review Card */}
          <Card className="metallic-surface shadow-card animate-fade-in">
            <CardContent className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                {review.logo_url ? (
                  <img
                    src={review.logo_url}
                    alt={`${review.prop_firm_name} logo`}
                    className="w-20 h-20 object-contain rounded-lg bg-background p-2"
                  />
                ) : (
                  <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">{review.prop_firm_name.charAt(0)}</span>
                  </div>
                )}
                <div className="flex-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    {review.prop_firm_name}
                  </h1>
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <div
                          key={dot}
                          className={`w-2.5 h-2.5 rounded-full ${dot <= roundedRating ? "bg-primary" : "bg-secondary"}`}
                        />
                      ))}
                    </div>
                    <Badge variant="secondary" className={`font-semibold ${getRankColor(effectiveRating)}`}>
                      {effectiveRating.toFixed(1)}/5 — {getRankLabel(effectiveRating)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{formatDate(review.created_at)}</p>
                </div>
              </div>

              {/* Timing */}
              {(review.payout_processing_days || review.account_allocation_hours) && (
                <div className="flex gap-4 mb-6 text-sm flex-wrap">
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

              {/* Review text */}
              <div className="relative p-5 bg-muted/30 rounded-lg border border-border/50 mb-6">
                <div className="absolute top-3 left-3 text-4xl text-primary/20 leading-none">"</div>
                <p className="text-foreground/90 leading-relaxed italic pl-6">{review.review}</p>
                <div className="absolute bottom-3 right-3 text-4xl text-primary/20 leading-none">"</div>
              </div>

              {/* Detailed ratings */}
              <div className="space-y-3 mb-6">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Radar className="w-5 h-5 metallic-icon" /> Detailed Ratings
                </h2>
                {review.spreads_rating != null && renderRatingBar(review.spreads_rating, "Spreads", <Gauge className="w-3.5 h-3.5 metallic-icon" />)}
                {review.execution_speed_rating != null && renderRatingBar(review.execution_speed_rating, "Execution Speed", <Zap className="w-3.5 h-3.5 metallic-icon" />)}
                {review.slippage_rating != null && renderRatingBar(review.slippage_rating, "Slippage", <HeartPulse className="w-3.5 h-3.5 metallic-icon" />)}
                {review.customer_support_rating != null && renderRatingBar(review.customer_support_rating, "Customer Support", <ShieldCheck className="w-3.5 h-3.5 metallic-icon" />)}
                {review.payout_speed_rating != null && renderRatingBar(review.payout_speed_rating, "Payout Speed", <Clock className="w-3.5 h-3.5 metallic-icon" />)}
                {review.rules_rating != null && renderRatingBar(review.rules_rating, "Rules Fairness", <ScrollText className="w-3.5 h-3.5 metallic-icon" />)}
              </div>

              {/* CTA */}
              {review.affiliate_link && (
                <Button
                  className="w-full metallic-surface border border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300"
                  onClick={() => window.open(review.affiliate_link, "_blank")}
                >
                  <ExternalLink className="mr-2 h-4 w-4 metallic-icon" />
                  Trade with {review.prop_firm_name}
                </Button>
              )}
            </CardContent>
          </Card>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PropReviewDetail;
