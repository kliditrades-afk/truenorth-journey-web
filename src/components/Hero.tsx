import { useState, useEffect, useRef, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ArrowRight, Crosshair, Gauge, ChartSpline, Crown, Flame, Fingerprint, Gem, ShieldAlert, Ticket } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Link } from "react-router-dom";

const ROTATING_PHRASES = [
  "Honest Prop Firm Reviews",
  "Transparent Performance Stats",
  "Real Trading Statistics",
];

const useTypingEffect = (phrases: string[], typingSpeed = 55, deletingSpeed = 25, pauseDuration = 2500) => {
  const [displayText, setDisplayText] = useState("");
  const phraseIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const tick = useCallback(() => {
    const currentPhrase = phrases[phraseIndexRef.current];

    if (!isDeletingRef.current) {
      charIndexRef.current++;
      setDisplayText(currentPhrase.slice(0, charIndexRef.current));

      if (charIndexRef.current === currentPhrase.length) {
        timerRef.current = setTimeout(() => {
          isDeletingRef.current = true;
          tick();
        }, pauseDuration);
        return;
      }

      const jitter = Math.random() * 40;
      timerRef.current = setTimeout(tick, typingSpeed + jitter);
    } else {
      charIndexRef.current--;
      setDisplayText(currentPhrase.slice(0, charIndexRef.current));

      if (charIndexRef.current === 0) {
        isDeletingRef.current = false;
        phraseIndexRef.current = (phraseIndexRef.current + 1) % phrases.length;
        timerRef.current = setTimeout(tick, 300);
        return;
      }

      timerRef.current = setTimeout(tick, deletingSpeed);
    }
  }, [phrases, typingSpeed, deletingSpeed, pauseDuration]);

  useEffect(() => {
    timerRef.current = setTimeout(tick, typingSpeed);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [tick, typingSpeed]);

  return displayText;
};

export const Hero = () => {
  const statsAnimation = useScrollAnimation({ threshold: 0.2, delay: 200 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2, delay: 400 });
  const typedText = useTypingEffect(ROTATING_PHRASES);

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

      {/* Light gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-accent/[0.02]"></div>

      <div className="relative z-10 min-h-screen flex flex-col pt-20 md:pt-20">
        {/* Top Section - Brand */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto w-full">
            <div className="mb-12 md:mb-16 space-y-8 md:space-y-10">
              <div className="inline-flex items-center gap-4 mb-6 animate-fade-in">
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
                <Badge variant="secondary" className="metallic-surface text-sm md:text-base px-8 py-4 font-bold border-2 border-[hsl(220_15%_70%/0.5)] dark:border-[hsl(220_15%_60%/0.4)] text-foreground shadow-[0_0_20px_hsl(220_15%_70%/0.15)] bg-gradient-to-br from-[hsl(220_10%_92%)] via-[hsl(220_8%_88%)] to-[hsl(220_10%_82%)] dark:from-[hsl(220_10%_25%)] dark:via-[hsl(220_8%_20%)] dark:to-[hsl(220_10%_15%)]">
                  <span className="metallic-accent font-black tracking-wider">EST. DEC 27, 2022</span>
                </Badge>
                <div className="h-px bg-gradient-primary flex-1 max-w-20"></div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black mb-6 animate-fade-in leading-[0.95] tracking-tight break-words" style={{ animationDelay: '0.2s' }}>
                <span className="metallic-accent relative block" style={{ WebkitTextFillColor: 'transparent' }}>
                  TRUENORTHTRADR
                </span>
              </h1>
              
              <div className="min-h-[3.5rem] md:min-h-[2.5rem] flex items-center justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <p className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed">
                  <span className="text-foreground font-semibold">{typedText}</span>
                  <span className="inline-block w-[2px] h-[1.1em] bg-primary align-middle ml-0.5 animate-pulse" />
                  <span className="text-muted-foreground mx-2">from a Funded Trader</span>
                </p>
              </div>

              <p className="text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                Searching for the right prop firm? I've been navigating the prop firm space since 2022 and now, I'm testing the top players, so you don't have to. Get unbiased reviews based on my personal trading journey, exclusive discount codes, and real insights to help you avoid costly mistakes and find the firm that actually pays.
              </p>

              {/* Quick Navigation Links */}
              <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.55s' }}>
                <span className="text-sm text-muted-foreground">Explore:</span>
                <Link to="/prop-experience" className="text-sm font-semibold text-primary hover:text-primary/80 underline underline-offset-4 transition-colors">
                  Prop Firm Reviews
                </Link>
                <span className="text-muted-foreground/40">|</span>
                <Link to="/discounts" className="text-sm font-semibold text-primary hover:text-primary/80 underline underline-offset-4 transition-colors">
                  Discount Codes
                </Link>
                <span className="text-muted-foreground/40">|</span>
                <Link to="/bad-prop-rules" className="text-sm font-semibold text-primary hover:text-primary/80 underline underline-offset-4 transition-colors">
                  Bad Prop Rules to Avoid
                </Link>
              </div>

              {/* Hero CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/85 text-primary-foreground px-10 sm:px-14 py-7 sm:py-8 text-lg sm:text-2xl font-black group shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => window.location.href = '/detailed-stats'}
                >
                  <ChartSpline className="w-6 h-6 mr-2" />
                  <span>View My Prop Firm Stats</span>
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 sm:px-14 py-7 sm:py-8 text-lg sm:text-2xl font-bold border-2 border-primary/40 hover:border-primary/70 hover:bg-primary/5 transition-all duration-300 w-full sm:w-auto rounded-xl"
                  onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Crown className="w-6 h-6 mr-2" />
                  <span>See My Funded Accounts</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Why Trust Section */}
        <div className="px-4 sm:px-6 lg:px-8 pb-10">
          <div className="max-w-4xl mx-auto">
            <div className="metallic-surface bg-card/60 border border-primary/20 rounded-2xl p-6 md:p-8 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 text-center">
                Why Trust My Prop Firm <span className="metallic-accent">Reviews?</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Fingerprint className="w-5 h-5 metallic-icon mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Funded trader with 3+ years experience</span>
                </div>
                <div className="flex items-start gap-3">
                  <Gem className="w-5 h-5 metallic-icon mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Tested 10+ prop firms personally</span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 metallic-icon mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">No BS. I call out bad rules and scams</span>
                </div>
                <div className="flex items-start gap-3">
                  <Ticket className="w-5 h-5 metallic-icon mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Updated discount codes that actually work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Rated Quick Links */}
        <div className="px-4 sm:px-6 lg:px-8 pb-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <Link to="/prop-experience" className="group metallic-surface bg-card/60 border border-success/20 hover:border-success/40 rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                <Crown className="w-8 h-8 metallic-icon mx-auto mb-2" />
                <h3 className="font-bold text-foreground mb-1">Top-Rated Prop Firms for 2026</h3>
                <p className="text-xs text-muted-foreground">See my honest rankings</p>
              </Link>
              <Link to="/bad-prop-rules" className="group metallic-surface bg-card/60 border border-destructive/20 hover:border-destructive/40 rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                <ShieldAlert className="w-8 h-8 metallic-icon mx-auto mb-2" />
                <h3 className="font-bold text-foreground mb-1">Prop Firms to Avoid</h3>
                <p className="text-xs text-muted-foreground">Bad rules that hurt traders</p>
              </Link>
              <Link to="/discounts" className="group metallic-surface bg-card/60 border border-primary/20 hover:border-primary/40 rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                <Ticket className="w-8 h-8 metallic-icon mx-auto mb-2" />
                <h3 className="font-bold text-foreground mb-1">Exclusive Discount Codes</h3>
                <p className="text-xs text-muted-foreground">Save on your next challenge</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bento Grid Stats */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <div 
              ref={statsAnimation.elementRef}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mb-12 scroll-fade-up ${statsAnimation.isVisible ? 'visible' : ''}`}
              style={{ animationDelay: '0.6s' }}
            >
              {/* Large stat card - Win Rate */}
              <div className="md:col-span-7 group relative metallic-surface bg-card/80 rounded-3xl p-8 lg:p-10 md:interactive-card border border-primary/20 overflow-hidden">
                <div className="relative z-10">
                  <Crosshair className="w-14 h-14 metallic-icon mb-6" />
                  <div className="text-6xl lg:text-7xl font-black text-foreground mb-4 md:group-hover:text-primary transition-colors">
                    <AnimatedCounter value="70%" />
                  </div>
                  <div className="text-lg text-muted-foreground font-semibold mb-2">Win Rate</div>
                  <div className="text-sm text-muted-foreground/70">Consistent performance across all trading sessions</div>
                </div>
              </div>

              {/* Medium stat card - Experience */}
              <div className="md:col-span-5 group relative metallic-surface bg-card/80 rounded-3xl p-8 lg:p-10 md:interactive-card border border-accent/20 overflow-hidden">
                <div className="relative z-10">
                  <Gauge className="w-12 h-12 metallic-icon mb-6" />
                  <div className="text-5xl lg:text-6xl font-black text-foreground mb-4 md:group-hover:text-accent transition-colors">
                    <AnimatedCounter value="3+" />
                  </div>
                  <div className="text-base text-muted-foreground font-semibold mb-2">Years Experience</div>
                  <div className="text-sm text-muted-foreground/70">Continuous growth</div>
                </div>
              </div>

              {/* Small accent cards */}
              <div className="md:col-span-4 group relative metallic-surface bg-card/80 rounded-3xl p-6 md:interactive-card border border-success/20">
                <Crown className="w-10 h-10 metallic-icon mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">Funded Trader</div>
                <div className="text-sm text-muted-foreground">Prop Firm Trader</div>
              </div>

              <div className="md:col-span-4 group relative metallic-surface bg-card/80 rounded-3xl p-6 md:interactive-card border border-warning/20">
                <Flame className="w-10 h-10 metallic-icon mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">Active</div>
                <div className="text-sm text-muted-foreground">Daily Personal Analysis</div>
              </div>

              <div className="md:col-span-4 group relative metallic-surface bg-card/80 rounded-3xl p-6 md:interactive-card border border-primary/20">
                <ChartSpline className="w-10 h-10 metallic-icon mb-3" />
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
                  <span>My Verified Trading Performance</span>
                  <ChartSpline className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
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
