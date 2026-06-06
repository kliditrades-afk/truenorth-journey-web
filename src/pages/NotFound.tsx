import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { SystemStatusBar } from "@/components/SystemStatusBar";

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
      <SystemStatusBar />
      <Navigation />
      <main className="flex-1 flex items-center justify-center min-h-[70vh] pt-20">
        <div className="text-center px-6 max-w-xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            <span aria-hidden="true">//</span> system_error
          </span>
          <div className="font-mono text-7xl sm:text-8xl font-black text-foreground mt-3 mb-2 tracking-tighter">404</div>
          <div className="w-16 h-[0.5px] bg-primary mx-auto mb-6" />
          <h1 className="font-mono text-xl sm:text-2xl font-bold uppercase tracking-wider text-foreground mb-3">
            &gt; page_not_found
          </h1>
          <p className="font-mono text-xs text-muted-foreground mb-8">
            the route <span className="text-primary">{location.pathname}</span> does not exist in this terminal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/">
              <Button className="bg-primary text-primary-foreground font-mono font-bold text-xs uppercase tracking-wider px-6 py-5">
                <Home className="w-4 h-4 mr-2" />
                Return Home
              </Button>
            </Link>
            <Button
              variant="outline"
              className="font-mono font-bold text-xs uppercase tracking-wider px-6 py-5 border border-border"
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
