import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, Lightbulb, ShieldHalf } from "lucide-react";
import { timeline } from "@/data/timeline";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import robertPhoto from "@/assets/robert.jpeg.asset.json";

export const About = () => {
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const storyAnimation = useScrollAnimation({ delay: 0 });
  const timelineAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: philosophyRef, visibleItems: visiblePhilosophy } = useStaggeredAnimation(3, 0);
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section id="about" className="py-12 sm:py-20 bg-background relative overflow-hidden">
      {/* Desktop-only founder drawer */}
      {!isMobile && (
        <>
          {/* Hover trigger zone on left edge */}
          <div
            aria-hidden="true"
            onMouseEnter={() => setDrawerOpen(true)}
            className="hidden md:block absolute left-0 top-0 h-full w-4 z-30"
          />
          {/* Drawer panel */}
          <aside
            onMouseEnter={() => setDrawerOpen(true)}
            onMouseLeave={() => setDrawerOpen(false)}
            aria-label="Founder profile"
            className="hidden md:flex absolute left-0 top-0 h-full w-[320px] z-40 flex-col border-r border-border bg-background/40 backdrop-blur-2xl will-change-transform"
            style={{
              transform: drawerOpen ? "translateX(0)" : "translateX(-100%)",
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              borderLeft: "1px solid hsl(var(--primary))",
            }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                ./founder.profile
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </div>

            {/* Profile image container */}
            <div className="px-5 pt-6">
              <div
                className="aspect-square w-full border border-border bg-muted/30 relative overflow-hidden"
                style={{ outline: "1px solid hsl(var(--primary) / 0.15)", outlineOffset: "-4px" }}
              >
                <img
                  src={robertPhoto.url}
                  alt="Robert, founder of truenorthtradr"
                  className="w-full h-full object-cover grayscale"
                  loading="lazy"
                />
                <span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground bg-background/70 px-1.5 py-0.5">
                  IMG_001
                </span>
              </div>
            </div>

            {/* Typography hierarchy */}
            <div className="px-5 py-6 space-y-4 flex-1">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1">
                  Name
                </span>
                <h3 className="font-mono text-2xl font-bold text-foreground tracking-tight">
                  Robert
                </h3>
              </div>

              <div className="h-px w-full bg-border" />

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1">
                  Title
                </span>
                <p className="font-mono text-sm text-foreground leading-snug">
                  Founder &amp; CEO
                </p>
                <p className="font-mono text-sm leading-snug text-primary">
                  truenorthtradr
                </p>
              </div>

              <div className="h-px w-full bg-border" />

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1">
                  Milestone
                </span>
                <p className="font-mono text-xs text-foreground tracking-[0.15em]">
                  EST. DEC 27<sup>TH</sup> 2022
                </p>
              </div>
            </div>

            {/* Footer bar */}
            <div className="px-5 py-3 border-t border-border flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                STATUS: ACTIVE
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                v1.0
              </span>
            </div>
          </aside>
        </>
      )}

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div ref={headerAnimation.elementRef} className="mb-12 sm:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary mr-1.5" aria-hidden="true">//</span>about_me
          </span>
          <h2 className="text-foreground mt-2 mb-4">
            My Trading <span className="metallic-accent">Journey</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary mb-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border mb-12 sm:mb-16">
          {/* Personal Story */}
          <div ref={storyAnimation.elementRef} className="p-8 border-b lg:border-b-0 lg:border-r border-border">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">My Story</h3>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>My name is Robert, and my trading journey began on December 27th, 2022, a date that changed everything. Before trading, I was searching for direction and a way to build freedom through a craft.</p>
              <p>When I discovered the financial markets, I found more than charts and candles. I found a mirror reflecting my mindset, discipline, and resilience.</p>
              <p>My edge comes from understanding what moves me as a trader, building systems that work with my psychology, not against it. In 2025, I launched truenorthtradr to show myself that I can achieve great things.</p>
              <p>This site is where I share it all: the process, progress, pitfalls, and breakthroughs. Trading is no longer just something I do; it's who I am becoming.</p>
              <p className="font-medium text-foreground">This is the official and only home of truenorthtradr.</p>
            </div>
          </div>

          {/* Timeline */}
          <div ref={timelineAnimation.elementRef} className="p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">Timeline</h3>
            <div className="space-y-0 border-l border-dashed border-[var(--blueprint-line)]">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="relative pl-8 py-4 border-b border-border/30 last:border-b-0">
                    <div className="absolute left-[-4px] top-6 w-2 h-2 bg-primary" />
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-primary font-bold">{item.date}</span>
                      <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trading Philosophy */}
        <div ref={philosophyRef} className="border border-border">
          <div className="p-6 border-b border-border">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Trading <span className="metallic-accent">Philosophy</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { icon: Compass, title: "Systematic Approach", desc: "Every trade follows a proven methodology based on technical analysis and risk assessment" },
              { icon: Lightbulb, title: "Continuous Learning", desc: "Markets evolve constantly, and so must trading strategies and risk management techniques" },
              { icon: ShieldHalf, title: "Risk Management First", desc: "Protecting capital is paramount - profits follow when risks are properly managed" },
            ].map((item, i) => (
              <div key={i} className="p-6 text-center">
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-mono text-sm font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
