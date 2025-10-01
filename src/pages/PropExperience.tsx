import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, StarOff, Filter, SortAsc } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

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
  const [filterRating, setFilterRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("rating-high");
  const [searchQuery, setSearchQuery] = useState<string>("");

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
        <Star key={index} className="w-5 h-5 fill-warning text-warning" />
      ) : (
        <StarOff key={index} className="w-5 h-5 text-muted-foreground" />
      )
    ));
  };

  const getRankColor = (rank: number) => {
    if (rank >= 4) return "text-success";
    if (rank >= 3) return "text-warning";
    return "text-destructive";
  };

  const getRankLabel = (rank: number) => {
    if (rank === 5) return "Excellent";
    if (rank === 4) return "Good";
    if (rank === 3) return "Average";
    if (rank === 2) return "Poor";
    return "Terrible";
  };

  const filteredAndSortedReviews = reviews
    .filter(review => {
      const matchesRating = filterRating === "all" || review.rank === parseInt(filterRating);
      const matchesSearch = review.prop_firm_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           review.review.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRating && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating-high":
          return b.rank - a.rank;
        case "rating-low":
          return a.rank - b.rank;
        case "name-asc":
          return a.prop_firm_name.localeCompare(b.prop_firm_name);
        case "name-desc":
          return b.prop_firm_name.localeCompare(a.prop_firm_name);
        default:
          return 0;
      }
    });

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
        <div className="text-center mb-8 animate-fade-in">
          <Badge variant="secondary" className="mb-4 text-sm sm:text-base px-3 py-1">Prop Trading Reviews</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Prop <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Best, Good, Bad, and Worst Experiences
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
            Honest reviews of proprietary trading firms based on personal experience
          </p>

          {/* Filters and Search */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
            
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">⭐⭐⭐⭐⭐ Excellent</SelectItem>
                <SelectItem value="4">⭐⭐⭐⭐ Good</SelectItem>
                <SelectItem value="3">⭐⭐⭐ Average</SelectItem>
                <SelectItem value="2">⭐⭐ Poor</SelectItem>
                <SelectItem value="1">⭐ Terrible</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating-high">Rating: High to Low</SelectItem>
                <SelectItem value="rating-low">Rating: Low to High</SelectItem>
                <SelectItem value="name-asc">Name: A to Z</SelectItem>
                <SelectItem value="name-desc">Name: Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedReviews.length} of {reviews.length} reviews
          </p>
        </div>

        {/* Reviews Grid */}
        {filteredAndSortedReviews.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {filteredAndSortedReviews.map((review, index) => (
              <Card 
                key={review.id} 
                className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 card-entrance will-change-transform border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  {/* Header with colored accent */}
                  <div className={`p-6 sm:p-8 border-b-4 ${review.rank >= 4 ? 'border-success' : review.rank >= 3 ? 'border-warning' : 'border-destructive'}`}>
                    <div className="flex items-start gap-6">
                      {/* Logo */}
                      <div className="flex-shrink-0">
                        {review.logo_url ? (
                          <img 
                            src={review.logo_url} 
                            alt={`${review.prop_firm_name} logo`}
                            className="w-20 h-20 object-contain rounded-xl bg-background/50 p-2 shadow-md"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center shadow-md">
                            <span className="text-3xl font-bold text-primary-foreground">
                              {review.prop_firm_name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold text-foreground mb-3">
                          {review.prop_firm_name}
                        </h3>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex gap-1">
                            {renderStars(review.rank)}
                          </div>
                        </div>
                        <Badge 
                          variant={review.rank >= 4 ? "default" : "secondary"}
                          className={`${getRankColor(review.rank)} font-semibold text-sm`}
                        >
                          {getRankLabel(review.rank)}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="p-6 sm:p-8">
                    <div className="relative">
                      <div className="absolute -left-2 top-0 text-6xl text-primary/20 leading-none">"</div>
                      <p className="text-foreground/90 leading-relaxed text-base pl-6 italic">
                        {review.review}
                      </p>
                      <div className="absolute -right-2 bottom-0 text-6xl text-primary/20 leading-none">"</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {reviews.length === 0 ? "No Reviews Available" : "No Matching Reviews"}
            </h3>
            <p className="text-muted-foreground">
              {reviews.length === 0 
                ? "Check back soon for detailed prop firm reviews and experiences."
                : "Try adjusting your filters or search query."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default PropExperience;