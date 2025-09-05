import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, StarOff } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface PropReview {
  id: string;
  prop_firm_name: string;
  logo_url?: string;
  rank: number;
  review: string;
}

const PropExperience = () => {
  const [reviews, setReviews] = useState<PropReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from('prop_reviews')
          .select('*')
          .order('rank', { ascending: false });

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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      index < rating ? (
        <Star key={index} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ) : (
        <StarOff key={index} className="w-5 h-5 text-muted-foreground" />
      )
    ));
  };

  const getRankColor = (rank: number) => {
    if (rank >= 4) return "text-green-500";
    if (rank >= 3) return "text-yellow-500";
    return "text-red-500";
  };

  const getRankLabel = (rank: number) => {
    if (rank === 5) return "Excellent";
    if (rank === 4) return "Good";
    if (rank === 3) return "Average";
    if (rank === 2) return "Poor";
    return "Terrible";
  };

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
    <div className="min-h-screen bg-background page-transition">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-200 hover:gap-3 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:block">Back to Home</span>
              <span className="sm:hidden">Back</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <Badge variant="secondary" className="mb-4 text-sm sm:text-base px-3 py-1">Prop Trading Reviews</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Prop <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Best, Good, Bad, and Worst Experiences
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Honest reviews of proprietary trading firms based on personal experience
          </p>
        </div>

        {/* Reviews Grid */}
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <Card 
                key={review.id} 
                className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 card-entrance will-change-transform"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6 sm:p-8">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    {/* Logo */}
                    {review.logo_url ? (
                      <img 
                        src={review.logo_url} 
                        alt={`${review.prop_firm_name} logo`}
                        className="w-16 h-16 object-contain rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">
                          {review.prop_firm_name.charAt(0)}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {review.prop_firm_name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {renderStars(review.rank)}
                        </div>
                        <span className={`font-semibold ${getRankColor(review.rank)}`}>
                          {getRankLabel(review.rank)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <p className="text-muted-foreground leading-relaxed">
                      {review.review}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Reviews Available</h3>
            <p className="text-muted-foreground">
              Check back soon for detailed prop firm reviews and experiences.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default PropExperience;