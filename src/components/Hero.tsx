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
  const statsAnimation = useScrollAnimation({ threshold: 0.2, delay: 0 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2, delay: 0 });
  const typedText = useTypingEffect(ROTATING_PHRASES);

  return (
    <section className="min-h-screen relative overflow-hidden bg-background w-full">
      <div className="relative z-10 min-h-screen flex flex-col pt-[78px] md:pt-[86px]">
        {/* Asymmetric Hero Brand */}
        <div className="flex-1 flex items-start px-4 sm:px-6 lg:px-8 pt-8 md:pt-16">
          <div className="max-w-7xl mx-auto w-full">
            {/* Asymmetric layout — brand anchored left */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 mb-16">
              {/* Left: Massive brand statement */}
              <div className="lg:col-span-8 lg:border-r lg:border-dashed lg:border-[var(--blueprint-line)] lg:pr-12">
                <div className="mb-6">
                  <span className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
                    est. dec 27, 2022
                  </span>
                </div>
                
                <h1 className="font-display font-black lowercase tracking-tighter text-foreground mb-8" style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', lineHeight: '0.9' }}>
                  truenorthtradr
                </h1>

                <div className="min-h-[2.5rem] flex items-center mb-6">
                  <p className="font-mono text-sm md:text-base">
                    <span className="text-primary font-bold">{typedText}</span>
                    <span className="inline-block w-[2px] h-[1em] bg-primary align-middle ml-0.5" />
                    <span className="text-muted-foreground ml-2">from a Funded Trader</span>
                  </p>
                </div>

                <p className="text-sm md:text-base max-w-2xl text-muted-foreground leading-relaxed mb-8 font-body">
                  Searching for the right prop firm? I've been navigating the prop firm space since 2022 and now, I'm testing the top players, so you don't have to. Get unbiased reviews based on my personal trading journey, exclusive discount codes, and real insights to help you avoid costly mistakes and find the firm that actually pays.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground font-mono font-bold text-sm px-8 py-6 static-glow w-full sm:w-auto"
                    onClick={() => window.location.href = '/detailed-stats'}
                  >
                    <ChartSpline className="w-4 h-4 mr-2" />
                    View My Prop Firm Stats
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="font-mono font-bold text-sm px-8 py-6 border border-border w-full sm:w-auto"
                    onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    See My Funded Accounts
                  </Button>
                </div>

                {/* Quick Links */}
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="text-muted-foreground uppercase tracking-wider">Explore:</span>
                  <Link to="/prop-experience" className="text-primary font-bold underline underline-offset-4">Reviews</Link>
                  <span className="text-muted-foreground/30">│</span>
                  <Link to="/discounts" className="text-primary font-bold underline underline-offset-4">Discounts</Link>
                  <span className="text-muted-foreground/30">│</span>
                  <Link to="/bad-prop-rules" className="text-primary font-bold underline underline-offset-4">Bad Rules</Link>
                </div>
              </div>

              {/* Right: Trust signals */}
              <div className="lg:col-span-4 lg:pl-12 flex flex-col justify-center">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                  Why Trust My Reviews?
                </h2>
                <div className="space-y-4 border-l border-dashed border-[var(--blueprint-line)] pl-6">
                  <div className="flex items-start gap-3">
                    <Fingerprint className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">Funded trader with 3+ years experience</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Gem className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">Tested 10+ prop firms personally</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">No BS. I call out bad rules and scams</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ticket className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">Updated discount codes that actually work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Rated Quick Links */}
        <div className="px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
              <Link to="/prop-experience" className="group p-6 bg-card">
                <div className="flex items-center gap-3 mb-2">
                  <Crown className="w-5 h-5 text-primary" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Rankings</span>
                </div>
                <h3 className="font-bold text-foreground text-sm mb-1">Top-Rated Prop Firms for 2026</h3>
                <p className="text-xs text-muted-foreground">See my honest rankings →</p>
              </Link>
              <Link to="/bad-prop-rules" className="group p-6 bg-card">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldAlert className="w-5 h-5 text-destructive" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Warnings</span>
                </div>
                <h3 className="font-bold text-foreground text-sm mb-1">Prop Firms to Avoid</h3>
                <p className="text-xs text-muted-foreground">Bad rules that hurt traders →</p>
              </Link>
              <Link to="/discounts" className="group p-6 bg-card">
                <div className="flex items-center gap-3 mb-2">
                  <Ticket className="w-5 h-5 text-primary" />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Savings</span>
                </div>
                <h3 className="font-bold text-foreground text-sm mb-1">Exclusive Discount Codes</h3>
                <p className="text-xs text-muted-foreground">Save on your next challenge →</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bento Grid Stats */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <div ref={statsAnimation.elementRef} className="grid grid-cols-1 md:grid-cols-12 gap-0 border border-border mb-12">
              {/* Large stat - Win Rate */}
              <div className="md:col-span-7 p-8 lg:p-10 bg-card border-b md:border-b-0 md:border-r border-border">
                <Crosshair className="w-10 h-10 text-primary mb-4" />
                <div className="font-mono text-5xl lg:text-6xl font-black text-foreground mb-2">
                  <AnimatedCounter value="70%" />
                </div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">Win Rate</div>
                <div className="text-xs text-muted-foreground/70">Consistent performance across all trading sessions</div>
              </div>

              {/* Experience */}
              <div className="md:col-span-5 p-8 lg:p-10 bg-card">
                <Gauge className="w-8 h-8 text-primary mb-4" />
                <div className="font-mono text-4xl lg:text-5xl font-black text-foreground mb-2">
                  <AnimatedCounter value="3+" />
                </div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">Years Experience</div>
                <div className="text-xs text-muted-foreground/70">Continuous growth</div>
              </div>

              {/* Small stat cards */}
              <div className="md:col-span-4 p-6 bg-card border-t border-border md:border-r">
                <Crown className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-lg font-bold text-foreground">Funded Trader</div>
                <div className="text-xs text-muted-foreground">Prop Firm Trader</div>
              </div>
              <div className="md:col-span-4 p-6 bg-card border-t border-border md:border-r">
                <Flame className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-lg font-bold text-foreground">Active</div>
                <div className="text-xs text-muted-foreground">Daily Personal Analysis</div>
              </div>
              <div className="md:col-span-4 p-6 bg-card border-t border-border">
                <ChartSpline className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-lg font-bold text-foreground">Building a Verified</div>
                <div className="text-xs text-muted-foreground">Track Record</div>
              </div>
            </div>

            {/* Secondary CTA */}
            <div ref={ctaAnimation.elementRef} className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground font-mono font-bold text-sm px-8 py-5 w-full sm:w-auto"
                onClick={() => document.getElementById('detailed-statistics')?.scrollIntoView({ behavior: 'smooth' })}
              >
                My System Performance
                <ChartSpline className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="font-mono font-bold text-sm px-8 py-5 border border-border w-full sm:w-auto"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                About Me
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
