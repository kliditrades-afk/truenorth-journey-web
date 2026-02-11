import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BookOpen, Users } from "lucide-react";
import { timeline } from "@/data/timeline";
import abstractWavesBg from "@/assets/abstract-waves-bg.jpg";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const About = () => {
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const storyAnimation = useScrollAnimation({ delay: 100 });
  const timelineAnimation = useScrollAnimation({ delay: 200 });
  const { elementRef: philosophyRef, visibleItems: visiblePhilosophy } = useStaggeredAnimation(3, 150);

  return (
    <section id="about" className="py-12 sm:py-20 bg-background relative overflow-hidden">
      {/* Abstract Waves Background - Desktop Only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage: `url(${abstractWavesBg})`,
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div 
          ref={headerAnimation.elementRef}
          className={`text-center mb-12 sm:mb-16 scroll-fade-up ${headerAnimation.isVisible ? 'visible' : ''}`}
        >
          <Badge variant="secondary" className="mb-4 text-sm sm:text-base">About Me</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From curious beginner to professional trader - the path of continuous learning and market mastery
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Personal Story */}
          <div 
            ref={storyAnimation.elementRef}
            className={`space-y-6 scroll-slide-left ${storyAnimation.isVisible ? 'visible' : ''}`}
          >
            <Card className="bg-gradient-card shadow-card interactive-card will-change-transform">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl text-foreground">My Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  My name is Robert, and my trading journey began on December 27th, 2022, a date that changed everything. Before trading, I was searching for direction and a way to build freedom through a craft.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I discovered the financial markets, I found more than charts and candles. I found a mirror reflecting my mindset, discipline, and resilience. From day one, I treated trading as a skill to master, obsessing over risk-to-reward, psychology, and setup classification.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My edge comes from understanding what moves me as a trader, building systems that work with my psychology, not against it. In 2025, I launched truenorthtradr to show myself that I can achieve great things and help others directly or indirectly using my journey to consistent profitability.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This site is where I share it all: the process, progress, pitfalls, and breakthroughs. Trading is no longer just something I do; it's who I am becoming.
                </p>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  This is the official and only home of truenorthtradr.
                </p>
              </CardContent>
            </Card>

          </div>

          {/* Enhanced Timeline */}
          <div 
            ref={timelineAnimation.elementRef}
            className={`space-y-6 scroll-slide-right ${timelineAnimation.isVisible ? 'visible' : ''}`}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Trading Journey Timeline</h3>
              <p className="text-muted-foreground">From beginner to professional trader</p>
            </div>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary via-success to-primary"></div>
              
              <div className="space-y-8">
                {timeline.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="relative">
                      {/* Timeline dot */}
                      <div className="absolute left-6 w-4 h-4 bg-background border-2 border-primary rounded-full shadow-lg"></div>
                      
                      {/* Timeline content */}
                      <div className="ml-16">
                        <Card className={`${item.bgColor} border-l-4 ${item.color} shadow-elegant interactive-card`}>
                          <CardContent className="p-6">
                            <div className="flex items-start space-x-4">
                              <div className="flex-shrink-0">
                                <div className={`w-14 h-14 ${item.bgColor} rounded-xl flex items-center justify-center border ${item.color}`}>
                                  <Icon className="w-7 h-7 text-primary" />
                                </div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Badge variant={index === 0 ? "default" : "secondary"} className="font-medium">
                                    {item.date}
                                  </Badge>
                                  {index === 0 && (
                                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                                  )}
                                </div>
                                <h4 className="text-lg font-bold text-foreground mb-3">{item.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Trading Philosophy */}
        <Card className="bg-gradient-card shadow-card" ref={philosophyRef}>
          <CardHeader>
            <CardTitle className="text-2xl text-foreground text-center">Trading Philosophy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className={`space-y-3 scroll-scale-in ${visiblePhilosophy.has(0) ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto icon-hover">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">Systematic Approach</h4>
                <p className="text-muted-foreground text-sm">Every trade follows a proven methodology based on technical analysis and risk assessment</p>
              </div>
              <div className={`space-y-3 scroll-scale-in ${visiblePhilosophy.has(1) ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto icon-hover">
                  <Users className="w-8 h-8 text-success" />
                </div>
                <h4 className="font-semibold text-foreground">Continuous Learning</h4>
                <p className="text-muted-foreground text-sm">Markets evolve constantly, and so must trading strategies and risk management techniques</p>
              </div>
              <div className={`space-y-3 scroll-scale-in ${visiblePhilosophy.has(2) ? 'visible' : ''}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto icon-hover">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">Risk Management First</h4>
                <p className="text-muted-foreground text-sm">Protecting capital is paramount - profits follow when risks are properly managed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Entity Distinction FAQ */}
        <Card className="bg-gradient-card shadow-card mt-8">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Is this truenorthtrader?</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No. This is <strong className="text-foreground">truenorthtradr</strong> (spelled without the 'e'). This is a private personal portfolio for documenting trading achievements and is not affiliated with any commercial "trader" domains.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">What is TNT ASSIST?</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                TNT ASSIST is our built-in AI assistant powered by <strong className="text-foreground">Johnny Storm</strong>. You can find the floating button in the bottom-right corner of every page. Click it to ask questions about Robert's trading stats, prop firm reviews, discount codes, platform comparisons, and anything else on this site. It works on mobile, tablet, and desktop.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};