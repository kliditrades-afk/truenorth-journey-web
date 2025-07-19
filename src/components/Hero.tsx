import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo3D } from "@/components/Logo3D";
import { ArrowRight, TrendingUp, Target, BarChart3 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* 3D Logo Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20">
          <Logo3D size="large" enableControls={false} />
        </div>
        <div className="absolute bottom-32 right-32">
          <Logo3D size="medium" enableControls={false} />
        </div>
        <div className="absolute top-1/2 left-10 transform -translate-y-1/2">
          <Logo3D size="small" enableControls={false} />
        </div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-primary rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-accent rounded-full blur-3xl animate-pulse-glow animation-delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo with 3D version */}
          <div className="flex justify-center mb-8 animate-scale-in">
            <div className="relative">
              <Logo3D size="large" enableControls={true} className="drop-shadow-glow" />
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
              Trader focused on mastering market nuances and maintaining a strong trading mindset 📊 | Sharing insights for consistent growth
            </p>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto mb-8 animate-slide-in-right">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">51%</div>
              <div className="text-sm text-muted-foreground">Win Rate</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-center mb-2">
                <BarChart3 className="w-8 h-8 text-accent-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">3.1:1</div>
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