import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  Award, 
  Calendar,
  TrendingUp,
  BookOpen,
  Users,
  ArrowRight
} from "lucide-react";

export const About = () => {
  const timeline = [
    {
      date: "Present",
      title: "Advanced Trading Mastery",
      description: "Implementing sophisticated algorithmic trading systems and refined risk management protocols with consistent profitability",
      icon: TrendingUp,
      color: "border-primary",
      bgColor: "bg-primary/5"
    },
    {
      date: "2024",
      title: "Trading System Optimization",
      description: "Enhanced trading algorithms and developed advanced market analysis techniques for improved performance metrics",
      icon: Award,
      color: "border-success",
      bgColor: "bg-success/5"
    },
    {
      date: "2023",
      title: "Professional Trading Development",
      description: "Achieved consistent profitability and developed comprehensive risk management strategies across multiple asset classes",
      icon: BookOpen,
      color: "border-primary",
      bgColor: "bg-primary/5"
    },
    {
      date: "Dec 27, 2022",
      title: "Trading Journey Begins",
      description: "Started the professional trading journey with systematic learning of market fundamentals and strategy development",
      icon: GraduationCap,
      color: "border-success",
      bgColor: "bg-success/5"
    }
  ];

  const achievements = [
    {
      title: "Certified Financial Analyst",
      issuer: "CFA Institute",
      year: "2022",
      icon: Award
    },
    {
      title: "Professional Risk Manager",
      issuer: "PRMIA",
      year: "2021",
      icon: Award
    },
    {
      title: "Technical Analysis Certification",
      issuer: "CMT Association",
      year: "2020",
      icon: Award
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">About Me</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            My Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From curious beginner to professional trader - the path of continuous learning and market mastery
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Personal Story */}
          <div className="space-y-6">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">My Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  My name is Robert Tumu, and my trading journey began on December 27th, 2022—a date that changed everything. Before trading, I was searching for direction and a way to build freedom through discipline.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I discovered the financial markets, I found more than charts and candles—I found a mirror reflecting my mindset, discipline, and resilience. From day one, I treated trading as a skill to master, obsessing over risk-to-reward, psychology, and setup classification.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My edge comes from understanding what moves me as a trader—building systems that work with my psychology, not against it. In 2024, I launched TrueNorthTrader to help others build clarity and consistency in their journey.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This site is where I share it all—the process, progress, pitfalls, and breakthroughs. Trading is no longer just something I do; it's who I am becoming.
                </p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Certifications & Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                        <Icon className="w-5 h-5 text-primary" />
                        <div>
                          <div className="font-semibold text-foreground">{achievement.title}</div>
                          <div className="text-sm text-muted-foreground">{achievement.issuer} • {achievement.year}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Timeline */}
          <div className="space-y-6">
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
                        <Card className={`${item.bgColor} border-l-4 ${item.color} shadow-elegant hover:shadow-card transition-all duration-300 hover:-translate-y-1`}>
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
        <Card className="bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl text-foreground text-center">Trading Philosophy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">Systematic Approach</h4>
                <p className="text-muted-foreground text-sm">Every trade follows a proven methodology based on technical analysis and risk assessment</p>
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-success" />
                </div>
                <h4 className="font-semibold text-foreground">Continuous Learning</h4>
                <p className="text-muted-foreground text-sm">Markets evolve constantly, and so must trading strategies and risk management techniques</p>
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">Risk First</h4>
                <p className="text-muted-foreground text-sm">Protecting capital is paramount - profits follow when risks are properly managed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};