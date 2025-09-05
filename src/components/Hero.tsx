import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ArrowRight, TrendingUp, Target, BarChart3 } from "lucide-react";

export const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-background w-full">
      {/* Grid Background - Hidden on mobile for performance */}
      <div className="absolute inset-0 opacity-0 md:opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 40s linear infinite'
        }}></div>
      </div>

      {/* Mobile-optimized gradient orbs */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-5 md:opacity-10"></div>
      <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-primary rounded-full blur-2xl md:blur-3xl opacity-15 md:opacity-20 animate-float-slow"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 md:w-80 md:h-80 bg-gradient-accent rounded-full blur-2xl md:blur-3xl opacity-10 md:opacity-15 animate-magnetic-pull"></div>
      
      {/* Additional subtle gradient layers for depth */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-primary/5 via-transparent to-transparent"></div>

      <div className="relative z-10 min-h-screen flex flex-col pt-20 md:pt-20">
        {/* Top Section - Enhanced Layout */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto w-full">

            {/* Brand Name - Master Designer Typography */}
            <div className="mb-16 md:mb-20 space-y-8 md:space-y-12">
              <div className="inline-flex items-center gap-4 mb-8 animate-fade-in">
                <div className="h-px bg-gradient-primary flex-1 max-w-16 md:max-w-24"></div>
                <Badge variant="secondary" className="text-sm md:text-base px-4 md:px-6 py-2 md:py-3 font-semibold backdrop-blur-md border border-primary/20 shadow-glow">
                  EST. DEC 27, 2022
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-16 md:max-w-24"></div>
              </div>
              
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-display font-black mb-6 md:mb-8 animate-fade-in animate-text-glow break-words leading-[0.9] tracking-tighter" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-primary bg-clip-text text-transparent relative block">
                  TRUENORTHTRADR
                  <div className="absolute inset-0 bg-gradient-primary bg-clip-text text-transparent animate-shimmer"></div>
                </span>
              </h1>
              
              <div className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-medium max-w-4xl mx-auto leading-relaxed animate-fade-in-up space-y-3 md:space-y-4" style={{ animationDelay: '0.4s' }}>
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
                  Mastering market nuances
                </div>
                <div className="text-base md:text-lg text-muted-foreground/80">
                  with disciplined precision 📊
                </div>
                <div className="text-primary font-bold text-lg md:text-xl lg:text-2xl">
                  Sharing insights for consistent growth
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Grid - Master Designer Layout */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16 md:mb-20">
              <div className="group relative glass-morphism rounded-3xl p-8 lg:p-10 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade border border-primary/10" style={{ animationDelay: '0.6s' }}>
                <div className="absolute inset-0 rounded-3xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <Target className="w-12 h-12 lg:w-14 lg:h-14 text-primary mx-auto mb-6 group-hover:scale-110 group-hover:text-primary/80 transition-all duration-300" />
                <div className="text-4xl lg:text-5xl font-black text-foreground mb-3 group-hover:animate-glow-pulse">
                  <AnimatedCounter value="70%" />
                </div>
                <div className="text-sm lg:text-base text-muted-foreground uppercase tracking-wider font-semibold">Win Rate</div>
                <div className="mt-4 text-xs text-muted-foreground/60">Consistent performance metrics</div>
              </div>
              
              <div className="group relative glass-morphism rounded-3xl p-8 lg:p-10 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade border border-success/10" style={{ animationDelay: '0.8s' }}>
                <div className="absolute inset-0 rounded-3xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <TrendingUp className="w-12 h-12 lg:w-14 lg:h-14 text-success mx-auto mb-6 group-hover:scale-110 group-hover:text-primary transition-all duration-300" />
                <div className="text-4xl lg:text-5xl font-black text-foreground mb-3 group-hover:animate-glow-pulse">
                  <AnimatedCounter value="2.5+ YRS" />
                </div>
                <div className="text-sm lg:text-base text-muted-foreground uppercase tracking-wider font-semibold">Experience</div>
                <div className="mt-4 text-xs text-muted-foreground/60">Continuous learning and growing</div>
              </div>
            </div>

            {/* Enhanced CTA Section */}
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-8 px-2">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 sm:px-14 py-5 sm:py-6 text-lg sm:text-xl font-bold group shadow-glow hover:shadow-floating hover-magnetic transition-all duration-500 relative overflow-hidden w-full sm:w-auto max-w-sm rounded-2xl"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="relative z-10">Explore My Journey</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="glass-morphism px-10 sm:px-14 py-5 sm:py-6 text-lg sm:text-xl font-bold border-2 border-primary/30 hover:border-primary hover-magnetic transition-all duration-500 relative overflow-hidden group w-full sm:w-auto max-w-sm rounded-2xl"
                  onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="relative z-10">View Performance</span>
                  <BarChart3 className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-primary/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};