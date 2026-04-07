import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, Lightbulb, ShieldHalf } from "lucide-react";
import { timeline } from "@/data/timeline";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const About = () => {
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const storyAnimation = useScrollAnimation({ delay: 0 });
  const timelineAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: philosophyRef, visibleItems: visiblePhilosophy } = useStaggeredAnimation(3, 0);

  return (
    <section id="about" className="py-12 sm:py-20 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div ref={headerAnimation.elementRef} className="mb-12 sm:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">About Me</span>
          <h2 className="text-foreground mt-2 mb-4">
            My Trading <span className="metallic-accent">Journey</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary" />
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
