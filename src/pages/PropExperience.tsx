import { useEffect, useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Star, StarOff, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("rating-desc");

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

  const getBorderColor = (rank: number) => {
    if (rank >= 4) return "border-l-success";
    if (rank >= 3) return "border-l-warning";
    return "border-l-destructive";
  };

  const filteredAndSortedReviews = useMemo(() => {
    let filtered = reviews;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (review) =>
          review.prop_firm_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          review.review.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by rating
    if (filterRating !== "all") {
      const rating = parseInt(filterRating);
      filtered = filtered.filter((review) => review.rank === rating);
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case "rating-desc":
        sorted.sort((a, b) => b.rank - a.rank);
        break;
      case "rating-asc":
        sorted.sort((a, b) => a.rank - b.rank);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.prop_firm_name.localeCompare(b.prop_firm_name));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.prop_firm_name.localeCompare(a.prop_firm_name));
        break;
    }

    return sorted;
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
                className="pl-10"
              />
            </div>

            {/* Filter by Rating */}
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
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
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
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
            {filteredAndSortedReviews.map((review, index) => (
              <Card 
                key={review.id} 
                className={`bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 card-entrance will-change-transform border-l-4 ${getBorderColor(review.rank)}`}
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
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex">
                          {renderStars(review.rank)}
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={`font-semibold ${getRankColor(review.rank)}`}
                        >
                          {getRankLabel(review.rank)}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="relative p-5 bg-muted/30 rounded-lg border border-border/50">
                    <div className="absolute top-3 left-3 text-4xl text-primary/20 leading-none">"</div>
                    <p className="text-foreground/90 leading-relaxed italic pl-6">
                      {review.review}
                    </p>
                    <div className="absolute bottom-3 right-3 text-4xl text-primary/20 leading-none">"</div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              onClick={() => {
                setSearchQuery("");
                setFilterRating("all");
                setSortBy("rating-desc");
              }}
            >
              Clear Filters
            </Button>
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