import { useState, useEffect, useRef, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ArrowRight, Crosshair, Gauge, ChartSpline, Crown, Flame, Fingerprint, Gem, ShieldAlert, Ticket } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Link } from "react-router-dom";

const ROTATING_PHRASES = [
  "real trading statistics",
  "transparent performance stats",
  "honest prop firm reviews",
];

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#________";

/**
 * High-performance "decrypt" scramble effect.
 * - Each phrase locks in over ~700ms then holds for 3s.
 * - Pure setTimeout/requestAnimationFrame, no DOM thrash.
 */
const useScrambleEffect = (phrases: string[], holdMs = 3000, scrambleMs = 700) => {
  const [output, setOutput] = useState(phrases[0]);
  const indexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;

    const scrambleTo = (target: string) => {
      const start = performance.now();
      const fromLen = output.length;
      const maxLen = Math.max(fromLen, target.length);

      const frame = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - start) / scrambleMs);
        let next = "";
        for (let i = 0; i < maxLen; i++) {
          const lockThreshold = (i / maxLen) * 0.85;
          if (progress >= lockThreshold + 0.1) {
            next += target[i] ?? "";
          } else if (i < target.length) {
            next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }
        }
        setOutput(next);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          setOutput(target);
          timeoutRef.current = setTimeout(() => {
            indexRef.current = (indexRef.current + 1) % phrases.length;
            scrambleTo(phrases[indexRef.current]);
          }, holdMs);
        }
      };
      rafRef.current = requestAnimationFrame(frame);
    };

    timeoutRef.current = setTimeout(() => {
      indexRef.current = (indexRef.current + 1) % phrases.length;
      scrambleTo(phrases[indexRef.current]);
    }, holdMs);

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return output;
};

export const Hero = () => {
  const statsAnimation = useScrollAnimation({ threshold: 0.2, delay: 0 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2, delay: 0 });
  const scrambledText = useScrambleEffect(ROTATING_PHRASES);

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

                <div
                  className="flex flex-wrap items-baseline gap-x-2 mb-6 font-mono text-sm md:text-base"
                  style={{ minHeight: "2.5rem" }}
                >
                  <span
                    aria-live="polite"
                    className="text-primary font-bold tracking-tight tabular-nums lowercase"
                    style={{
                      fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace",
                      minWidth: "10ch",
                      display: "inline-block",
                    }}
                  >
                    {scrambledText}
                  </span>
                  <span className="inline-block w-[2px] h-[1em] bg-primary align-middle" />
                  <span
                    className="text-muted-foreground lowercase"
                    style={{ fontFamily: "'Roboto Mono', 'JetBrains Mono', monospace" }}
                  >
                    from a funded trader
                  </span>
                </div>

                <p className="text-sm md:text-base max-w-2xl text-muted-foreground leading-relaxed mb-8 font-body">
                  Get unbiased reviews based on my personal trading experience, exclusive discount codes, and real insights to help you avoid costly mistakes and find the firm that fits you and actually pays.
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

              {/* Right: Transparency Manifesto */}
              <aside
                className="lg:col-span-4 lg:pl-12 flex flex-col justify-center"
                aria-labelledby="why-trust-heading"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                  // transparency_manifesto
                </span>
                <h2
                  id="why-trust-heading"
                  className="font-mono text-base md:text-lg font-bold uppercase tracking-wider text-foreground mb-6"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  why trust my reviews?
                </h2>
                <ul
                  className="border-l-2 border-primary pl-5 space-y-3 bg-card/40 py-4"
                  style={{ fontFamily: "'Roboto Mono', monospace" }}
                >
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold">▸</span>
                    <span>I don't take payments to clean prop firm names.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold">▸</span>
                    <span>I hold firms I promote accountable. Always.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold">▸</span>
                    <span>Personal Accountability.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary font-bold">▸</span>
                    <span>I speak my mind. I pride myself in my authenticity.</span>
                  </li>
                </ul>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                  values &gt; monetary gain
                </p>
              </aside>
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
