import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Target, BarChart3 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-primary rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-accent rounded-full blur-3xl animate-pulse-glow animation-delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-scale-in">
            <div className="relative">
              <img 
                src="/lovable-uploads/57bd349e-fec8-4849-a4fa-a7af61de265d.png" 
                alt="True North Trader Logo"
                className="w-32 h-32 drop-shadow-glow"
              />
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-30 animate-pulse-glow"></div>
            </div>
          </div>

          {/* Hero Title */}
          <div className="animate-fade-in">
            <Badge variant="secondary" className="mb-6 text-lg px-4 py-2">
              Professional Trader
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              True North
              <span className="bg-gradient-primary bg-clip-text text-transparent block">
                Trader
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Navigating the financial markets with precision, discipline, and unwavering direction. 
              Follow my trading journey and market insights.
            </p>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-8 animate-slide-in-right">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-success" />
              </div>
              <div className="text-2xl font-bold text-foreground">+127%</div>
              <div className="text-sm text-muted-foreground">YTD Return</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">73%</div>
              <div className="text-sm text-muted-foreground">Win Rate</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-center mb-2">
                <BarChart3 className="w-8 h-8 text-accent-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">2.4:1</div>
              <div className="text-sm text-muted-foreground">Risk/Reward</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
              View Trading Performance
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
              Contact Me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};