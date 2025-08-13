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


      {/* Enhanced gradient orbs with mesh background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-10"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-float-slow"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-accent rounded-full blur-3xl opacity-15 animate-magnetic-pull"></div>

      <div className="relative z-10 min-h-screen flex flex-col pt-20">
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
              
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-display font-black mb-4 animate-fade-in animate-text-glow" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-primary bg-clip-text text-transparent tracking-tighter leading-none relative">
                  TRUENORTHTRADR
                  <div className="absolute inset-0 bg-gradient-primary bg-clip-text text-transparent animate-shimmer"></div>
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
              <div className="group glass-morphism rounded-2xl p-8 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade" style={{ animationDelay: '0.6s' }}>
                <Target className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 group-hover:text-primary/80 transition-all duration-300" />
                <div className="text-4xl font-black text-foreground mb-2 group-hover:animate-glow-pulse">
                  <AnimatedCounter value="51%" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Win Rate</div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </div>
              
              <div className="group glass-morphism rounded-2xl p-8 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade" style={{ animationDelay: '0.8s' }}>
                <BarChart3 className="w-10 h-10 text-accent-foreground mx-auto mb-4 group-hover:scale-110 group-hover:text-primary transition-all duration-300" />
                <div className="text-4xl font-black text-foreground mb-2 group-hover:animate-glow-pulse">
                  <AnimatedCounter value="3.1:1" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Risk/Reward</div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-accent opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </div>
              
              <div className="group glass-morphism rounded-2xl p-8 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade" style={{ animationDelay: '1s' }}>
                <TrendingUp className="w-10 h-10 text-success mx-auto mb-4 group-hover:scale-110 group-hover:text-primary transition-all duration-300" />
                <div className="text-4xl font-black text-foreground mb-2 group-hover:animate-glow-pulse">
                  <AnimatedCounter value="2.5+ YRS" />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Experience</div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </div>
              
              <div className="group glass-morphism rounded-2xl p-8 text-center hover-lift hover:shadow-floating transition-all duration-500 animate-slide-up-fade" style={{ animationDelay: '1.2s' }}>
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center relative">
                  {/* Core orb */}
                  <div className="w-6 h-6 bg-gradient-primary rounded-full animate-pulse group-hover:scale-110 transition-transform duration-300 z-10"></div>
                  {/* Inner glow */}
                  <div className="absolute inset-0 w-8 h-8 bg-gradient-primary rounded-full opacity-60 animate-ping group-hover:opacity-80"></div>
                  {/* Outer ring */}
                  <div className="absolute inset-0 w-10 h-10 border-2 border-primary/40 rounded-full animate-spin-slow group-hover:border-primary/60"></div>
                  {/* Outer glow */}
                  <div className="absolute inset-0 w-12 h-12 bg-gradient-primary rounded-full opacity-20 animate-pulse group-hover:opacity-30" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <div className="text-4xl font-black text-foreground mb-2 group-hover:animate-glow-pulse">LIVE</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Trading</div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-5 text-lg font-bold group shadow-glow hover:shadow-floating hover-magnetic transition-all duration-500 relative overflow-hidden"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="relative z-10">Explore My Journey</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="glass-morphism px-12 py-5 text-lg font-bold border-2 border-primary/30 hover:border-primary hover-magnetic transition-all duration-500 relative overflow-hidden group"
                  onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="relative z-10">View Performance</span>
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