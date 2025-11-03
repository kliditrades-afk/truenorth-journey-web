import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ArrowRight, TrendingUp, Target, BarChart3, Trophy, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export const Hero = () => {
  const statsAnimation = useScrollAnimation({ threshold: 0.2, delay: 200 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2, delay: 400 });

  return (
    <section className="min-h-screen relative overflow-hidden bg-background w-full">
      {/* Geometric Pattern Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'var(--pattern-grid)',
            backgroundSize: '60px 60px',
          }}
        />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'var(--pattern-dots)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      {/* Gradient orbs with glass morphism */}
      <div className="absolute inset-0 bg-gradient-mesh"></div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-float-slow"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-accent rounded-full blur-3xl opacity-15 animate-magnetic-pull"></div>

      <div className="relative z-10 min-h-screen flex flex-col pt-20 md:pt-20">
        {/* Top Section - Brand */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto w-full">
            <div className="mb-12 md:mb-16 space-y-8 md:space-y-10">
              <div className="inline-flex items-center gap-4 mb-6 animate-fade-in">
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
                <Badge variant="secondary" className="text-sm md:text-base px-6 py-3 font-semibold glass-morphism border border-primary/30 shadow-glow">
                  EST. DEC 27, 2022
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black mb-6 animate-fade-in leading-[0.95] tracking-tight break-words" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-primary bg-clip-text text-transparent relative block">
                  TRUENORTHTRADR
                </span>
              </h1>
              
              <div className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed animate-fade-in-up space-y-3" style={{ animationDelay: '0.4s' }}>
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Mastering market nuances
                </div>
                <div className="text-base md:text-lg text-muted-foreground">
                  with disciplined precision 📊
                </div>
                <div className="text-primary font-bold text-lg md:text-xl lg:text-2xl">
                  Sharing insights for consistent growth
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Stats */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Bento Grid Layout */}
            <div 
              ref={statsAnimation.elementRef}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mb-12 scroll-fade-up ${statsAnimation.isVisible ? 'visible' : ''}`}
              style={{ animationDelay: '0.6s' }}
            >
              {/* Large stat card - Win Rate */}
              <div className="md:col-span-7 group relative glass-morphism rounded-3xl p-8 lg:p-10 interactive-card border border-primary/20 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-primary rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative z-10">
                  <Target className="w-14 h-14 text-primary mb-6 icon-hover" />
                  <div className="text-6xl lg:text-7xl font-black text-foreground mb-4 group-hover:text-primary transition-colors">
                    <AnimatedCounter value="70%" />
                  </div>
                  <div className="text-lg text-muted-foreground font-semibold mb-2">Win Rate</div>
                  <div className="text-sm text-muted-foreground/70">Consistent performance across all trading sessions</div>
                </div>
              </div>

              {/* Medium stat card - Experience */}
              <div className="md:col-span-5 group relative glass-morphism rounded-3xl p-8 lg:p-10 interactive-card border border-accent/20 overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-accent rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative z-10">
                  <TrendingUp className="w-12 h-12 text-accent mb-6 icon-hover" />
                  <div className="text-5xl lg:text-6xl font-black text-foreground mb-4 group-hover:text-accent transition-colors">
                    <AnimatedCounter value="2.5+" />
                  </div>
                  <div className="text-base text-muted-foreground font-semibold mb-2">Years Experience</div>
                  <div className="text-sm text-muted-foreground/70">Continuous growth</div>
                </div>
              </div>

              {/* Small accent cards */}
              <div className="md:col-span-4 group relative glass-morphism rounded-3xl p-6 interactive-card border border-success/20">
                <Trophy className="w-10 h-10 text-success mb-3 icon-hover" />
                <div className="text-2xl font-bold text-foreground mb-1">Funded Trader</div>
                <div className="text-sm text-muted-foreground">Prop Firm Trader</div>
              </div>

              <div className="md:col-span-4 group relative glass-morphism rounded-3xl p-6 interactive-card border border-warning/20">
                <Zap className="w-10 h-10 text-warning mb-3 icon-hover" />
                <div className="text-2xl font-bold text-foreground mb-1">Active</div>
                <div className="text-sm text-muted-foreground">Daily Personal Analysis</div>
              </div>

              <div className="md:col-span-4 group relative glass-morphism rounded-3xl p-6 interactive-card border border-primary/20">
                <BarChart3 className="w-10 h-10 text-primary mb-3 icon-hover" />
                <div className="text-2xl font-bold text-foreground mb-1">Building a Verified</div>
                <div className="text-sm text-muted-foreground">Track Record</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div 
              ref={ctaAnimation.elementRef}
              className={`text-center scroll-scale-in ${ctaAnimation.isVisible ? 'visible' : ''}`}
              style={{ animationDelay: '1s' }}
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl font-bold group shadow-glow hover:shadow-floating hover-magnetic transition-all duration-500 w-full sm:w-auto rounded-2xl ripple-effect"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>Explore My Journey</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="glass-morphism px-12 py-6 text-xl font-bold border-2 border-primary/40 hover:border-primary hover-magnetic transition-all duration-500 w-full sm:w-auto rounded-2xl ripple-effect"
                  onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>View Performance</span>
                  <BarChart3 className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
