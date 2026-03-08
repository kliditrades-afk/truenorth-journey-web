import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background grid-bg-subtle">
      <Helmet>
        <title>Page Not Found | truenorthtradr</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to truenorthtradr for honest prop firm reviews, discount codes, and trading stats." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navigation />
      <main className="flex-1 flex items-center justify-center min-h-[70vh] pt-20">
        <div className="text-center px-6">
          <div className="text-8xl font-black text-primary/20 mb-4 font-display">404</div>
          <h1 className="text-3xl font-bold text-foreground mb-3">Page Not Found</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-5 rounded-xl">
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-2 border-primary/30 hover:border-primary/50 px-6 py-5 rounded-xl"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
