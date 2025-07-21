import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo3D } from "@/components/Logo3D";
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

      {/* Floating 3D Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 opacity-20 animate-float">
          <Logo3D size="medium" enableControls={false} />
        </div>
        <div className="absolute top-3/4 right-1/4 opacity-15 animate-float-delayed">
          <Logo3D size="small" enableControls={false} />
        </div>
        <div className="absolute top-1/2 right-1/6 opacity-10 animate-float-slow">
          <Logo3D size="large" enableControls={false} />
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-pulse-glow"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-accent rounded-full blur-3xl opacity-15 animate-pulse-glow animation-delay-1000"></div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Section */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-5xl mx-auto">
            {/* Main Logo */}
            <div className="mb-12 animate-scale-in">
              <div className="relative inline-block">
                <Logo3D size="large" enableControls={true} className="drop-shadow-glow" />
                <div className="absolute -inset-4 bg-gradient-primary rounded-full blur-2xl opacity-20 animate-pulse-glow"></div>
              </div>
            </div>

            {/* Brand Name - Unbreakable */}
            <div className="mb-8 animate-fade-in">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-px bg-gradient-primary flex-1 max-w-24"></div>
                <Badge variant="secondary" className="text-base px-6 py-2 font-semibold">
                  EST. DEC 27, 2022
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-24"></div>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-2">
                <span className="bg-gradient-primary bg-clip-text text-transparent tracking-tight">
                  TRUE NORTH TRADER
                </span>
              </h1>
              
              <div className="text-xl md:text-2xl text-muted-foreground font-medium max-w-3xl mx-auto leading-relaxed">
                Mastering market nuances with disciplined precision 📊
                <br />
                <span className="text-primary font-semibold">Sharing insights for consistent growth</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Grid */}
        <div className="px-6 pb-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card/60 backdrop-blur-md border border-border/50 rounded-xl p-6 text-center hover:bg-card/80 transition-all duration-300">
                <Target className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">51%</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Win Rate</div>
              </div>
              
              <div className="bg-card/60 backdrop-blur-md border border-border/50 rounded-xl p-6 text-center hover:bg-card/80 transition-all duration-300">
                <BarChart3 className="w-8 h-8 text-accent-foreground mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">3.1:1</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Risk/Reward</div>
              </div>
              
              <div className="bg-card/60 backdrop-blur-md border border-border/50 rounded-xl p-6 text-center hover:bg-card/80 transition-all duration-300">
                <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">2+ YRS</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Experience</div>
              </div>
              
              <div className="bg-card/60 backdrop-blur-md border border-border/50 rounded-xl p-6 text-center hover:bg-card/80 transition-all duration-300">
                <div className="w-8 h-8 mx-auto mb-3 flex items-center justify-center">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full"></div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">LIVE</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Trading</div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-semibold group"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore My Journey
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-10 py-4 text-lg font-semibold border-2"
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