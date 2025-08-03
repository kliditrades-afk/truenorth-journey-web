import { Button } from "@/components/ui/button";
import { 
  Twitter, 
  Instagram,
  Youtube,
  Send,
  Mail,
  ArrowUp,
  Heart
} from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/lovable-uploads/57bd349e-fec8-4849-a4fa-a7af61de265d.png" 
                alt="True North Trader"
                className="w-10 h-10"
              />
              <span className="text-xl font-bold text-foreground">True North Trader</span>
            </div>
            <div className="mb-4">
              <p className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent tracking-wider">
                TRADE YOUR EDGE
              </p>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Trader focused on mastering market nuances and maintaining a strong trading mindset 📊 | Sharing insights for consistent growth
            </p>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open('https://x.com/truenorthtradr?t=j9GyVpQcu-SBGVgqxOuBgQ&s=09', '_blank')}
              >
                <Twitter className="w-4 h-4 mr-2" />
                Twitter
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open('https://www.instagram.com/truenorthtradr?igsh=MWR4Z2E2Z3FveGoyNg==', '_blank')}
              >
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open('https://youtube.com/@truenorthtradr?si=hhXUJ3TRZA0eMu0e', '_blank')}
              >
                <Youtube className="w-4 h-4 mr-2" />
                YouTube
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open('https://t.me/+jf3zbhPGAhBmOTA0', '_blank')}
              >
                <Send className="w-4 h-4 mr-2" />
                Telegram
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="/#detailed-statistics" className="text-muted-foreground hover:text-primary transition-colors">Performance</a></li>
              <li><a href="/#achievements" className="text-muted-foreground hover:text-primary transition-colors">Achievements</a></li>
              <li><a href="/#skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</a></li>
              <li><a href="/#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="/#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">contact@truenorthtrader.com</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={scrollToTop}
                className="w-full mt-4"
              >
                <ArrowUp className="w-4 h-4 mr-2" />
                Back to Top
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 True North Trader. Built with{" "}
            <Heart className="w-4 h-4 inline text-red-500" />{" "}
            for the trading community.
          </p>
        </div>
      </div>
    </footer>
  );
};