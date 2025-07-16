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
      year: "2024",
      title: "Advanced Trading Strategies",
      description: "Implementing sophisticated algorithmic trading systems and risk management protocols",
      icon: TrendingUp,
      color: "border-primary"
    },
    {
      year: "2022",
      title: "Professional Trading Career",
      description: "Transitioned to full-time trading with consistent profitability across multiple markets",
      icon: Award,
      color: "border-success"
    },
    {
      year: "2020",
      title: "Market Expertise Development",
      description: "Mastered technical analysis, risk management, and trading psychology fundamentals",
      icon: BookOpen,
      color: "border-primary"
    },
    {
      year: "2019",
      title: "Trading Journey Begins",
      description: "Started learning market fundamentals and developing trading strategies",
      icon: GraduationCap,
      color: "border-success"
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
                  My journey in trading began with a simple fascination for market movements and a desire to understand the forces that drive global economies. What started as curiosity evolved into a deep passion for technical analysis and risk management.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Over the years, I've developed a systematic approach to trading that combines rigorous technical analysis with disciplined risk management. My philosophy centers on the principle of "True North" - always staying oriented toward long-term success, regardless of short-term market volatility.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, I focus on sharing my knowledge and insights with fellow traders while continuously evolving my strategies to adapt to changing market conditions.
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

          {/* Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">Career Timeline</h3>
            <div className="space-y-6">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className={`bg-gradient-card shadow-card border-l-4 ${item.color}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {item.year}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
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