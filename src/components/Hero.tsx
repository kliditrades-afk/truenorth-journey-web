import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ArrowRight, TrendingUp, Target, BarChart3 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-background">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }}></div>
      </div>


      {/* Gradient Orbs with enhanced animations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-accent rounded-full blur-3xl opacity-15 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-primary rounded-full blur-2xl opacity-10 animate-orbit"></div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Section */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-5xl mx-auto">

            {/* Brand Name - Enhanced Typography */}
            <div className="mb-12 space-y-6">
              <div className="inline-flex items-center gap-3 mb-6 animate-fade-in">
                <div className="h-px bg-gradient-primary flex-1 max-w-24"></div>
                <Badge variant="secondary" className="text-base px-6 py-2 font-semibold backdrop-blur-md">
                  EST. DEC 27, 2022
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-24"></div>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-black mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-primary bg-clip-text text-transparent tracking-tighter leading-none">
                  TRUE NORTH
                </span>
                <br />
                <span className="bg-gradient-primary bg-clip-text text-transparent tracking-tighter leading-none">
                  TRADER
                </span>
              </h1>
              
              <div className="text-xl md:text-2xl text-muted-foreground font-medium max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <span className="text-2xl md:text-3xl font-semibold text-foreground">Mastering market nuances</span>
                <br />
                with disciplined precision 📊
                <br />
                <span className="text-primary font-bold text-xl md:text-2xl">Sharing insights for consistent growth</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Grid */}
        <div className="px-6 pb-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div className="group bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-8 text-center hover:bg-card/80 hover:border-primary/20 hover:shadow-glow transition-all duration-500 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Target className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-4xl font-black text-foreground mb-2">
                  <AnimatedCounter value="51%" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Win Rate</div>
              </div>
              
              <div className="group bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-8 text-center hover:bg-card/80 hover:border-primary/20 hover:shadow-glow transition-all duration-500 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <BarChart3 className="w-10 h-10 text-accent-foreground mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-4xl font-black text-foreground mb-2">
                  <AnimatedCounter value="3.1:1" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Risk/Reward</div>
              </div>
              
              <div className="group bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-8 text-center hover:bg-card/80 hover:border-primary/20 hover:shadow-glow transition-all duration-500 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '1s' }}>
                <TrendingUp className="w-10 h-10 text-success mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-4xl font-black text-foreground mb-2">
                  <AnimatedCounter value="2.5+ YRS" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Experience</div>
              </div>
              
              <div className="group bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-8 text-center hover:bg-card/80 hover:border-primary/20 hover:shadow-glow transition-all duration-500 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full animate-pulse group-hover:animate-scale-bounce"></div>
                </div>
                <div className="text-4xl font-black text-foreground mb-2">LIVE</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Trading</div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-5 text-lg font-bold group shadow-glow hover:shadow-elegant transition-all duration-300 hover:scale-105"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore My Journey
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-12 py-5 text-lg font-bold border-2 border-primary/30 hover:border-primary hover:bg-primary/5 hover:scale-105 transition-all duration-300"
                  onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Performance
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};