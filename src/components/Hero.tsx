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

      {/* Light gradient overlay - no blur for performance */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-accent/[0.02]"></div>

      <div className="relative z-10 min-h-screen flex flex-col pt-20 md:pt-20">
        {/* Top Section - Brand */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto w-full">
            <div className="mb-12 md:mb-16 space-y-8 md:space-y-10">
              <div className="inline-flex items-center gap-4 mb-6 animate-fade-in">
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
                <Badge variant="secondary" className="text-sm md:text-base px-6 py-3 font-bold bg-primary/10 border-2 border-primary/30 text-primary">
                  EST. DEC 27, 2022
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black mb-6 animate-fade-in leading-[0.95] tracking-tight break-words" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-primary bg-clip-text text-transparent relative block">
                  TRUENORTHTRADR
                </span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <span className="text-foreground font-semibold">Mastering market nuances</span>
                <span className="text-muted-foreground mx-2">with disciplined precision</span>
              </p>

              <p className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                I'm Robert, a funded prop trader documenting my journey to consistent profitability. Follow my verified track record, trading stats, and prop firm reviews to learn what actually works.
              </p>

              {/* Hero CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/85 text-primary-foreground px-10 sm:px-14 py-7 sm:py-8 text-lg sm:text-2xl font-black group shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => window.location.href = '/detailed-stats'}
                >
                  <BarChart3 className="w-6 h-6 mr-2" />
                  <span>View My Trading Stats</span>
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 sm:px-14 py-7 sm:py-8 text-lg sm:text-2xl font-bold border-2 border-primary/40 hover:border-primary/70 hover:bg-primary/5 transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Trophy className="w-6 h-6 mr-2" />
                  <span>See My Funded Accounts</span>
                </Button>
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
              <div className="md:col-span-7 group relative bg-card/80 rounded-3xl p-8 lg:p-10 md:interactive-card border border-primary/20 overflow-hidden">
                <div className="relative z-10">
                  <Target className="w-14 h-14 text-primary mb-6" />
                  <div className="text-6xl lg:text-7xl font-black text-foreground mb-4 md:group-hover:text-primary transition-colors">
                    <AnimatedCounter value="70%" />
                  </div>
                  <div className="text-lg text-muted-foreground font-semibold mb-2">Win Rate</div>
                  <div className="text-sm text-muted-foreground/70">Consistent performance across all trading sessions</div>
                </div>
              </div>

              {/* Medium stat card - Experience */}
              <div className="md:col-span-5 group relative bg-card/80 rounded-3xl p-8 lg:p-10 md:interactive-card border border-accent/20 overflow-hidden">
                <div className="relative z-10">
                  <TrendingUp className="w-12 h-12 text-accent mb-6" />
                  <div className="text-5xl lg:text-6xl font-black text-foreground mb-4 md:group-hover:text-accent transition-colors">
                    <AnimatedCounter value="3+" />
                  </div>
                  <div className="text-base text-muted-foreground font-semibold mb-2">Years Experience</div>
                  <div className="text-sm text-muted-foreground/70">Continuous growth</div>
                </div>
              </div>

              {/* Small accent cards */}
              <div className="md:col-span-4 group relative bg-card/80 rounded-3xl p-6 md:interactive-card border border-success/20">
                <Trophy className="w-10 h-10 text-success mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">Funded Trader</div>
                <div className="text-sm text-muted-foreground">Prop Firm Trader</div>
              </div>

              <div className="md:col-span-4 group relative bg-card/80 rounded-3xl p-6 md:interactive-card border border-warning/20">
                <Zap className="w-10 h-10 text-warning mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">Active</div>
                <div className="text-sm text-muted-foreground">Daily Personal Analysis</div>
              </div>

              <div className="md:col-span-4 group relative bg-card/80 rounded-3xl p-6 md:interactive-card border border-primary/20">
                <BarChart3 className="w-10 h-10 text-primary mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">Building a Verified</div>
                <div className="text-sm text-muted-foreground">Track Record</div>
              </div>
            </div>

            {/* Secondary CTA */}
            <div 
              ref={ctaAnimation.elementRef}
              className={`text-center scroll-scale-in ${ctaAnimation.isVisible ? 'visible' : ''}`}
              style={{ animationDelay: '1s' }}
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-5 text-lg font-bold group shadow-md hover:shadow-lg transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>View Performance</span>
                  <BarChart3 className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-10 py-5 text-lg font-bold border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>About Me</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
