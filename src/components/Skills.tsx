import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  BarChart3, 
  Target, 
  Brain,
  Shield,
  Zap,
  LineChart,
  PieChart,
  Activity,
  Calculator,
  Eye,
  Clock
} from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Technical Analysis",
      icon: BarChart3,
      skills: [
        { name: "Chart Patterns", level: 95, color: "bg-success" },
        { name: "Support & Resistance", level: 92, color: "bg-primary" },
        { name: "Moving Averages", level: 88, color: "bg-success" },
        { name: "RSI & MACD", level: 90, color: "bg-primary" }
      ]
    },
    {
      title: "Risk Management",
      icon: Shield,
      skills: [
        { name: "Position Sizing", level: 96, color: "bg-success" },
        { name: "Stop Loss Strategy", level: 94, color: "bg-primary" },
        { name: "Portfolio Allocation", level: 89, color: "bg-success" },
        { name: "Risk Assessment", level: 91, color: "bg-primary" }
      ]
    },
    {
      title: "Trading Psychology",
      icon: Brain,
      skills: [
        { name: "Emotional Control", level: 87, color: "bg-success" },
        { name: "Discipline", level: 93, color: "bg-primary" },
        { name: "Patience", level: 85, color: "bg-success" },
        { name: "Decision Making", level: 90, color: "bg-primary" }
      ]
    }
  ];

  const tradingTools = [
    { name: "TradingView", icon: LineChart, description: "Advanced charting platform" },
    { name: "MetaTrader 5", icon: Activity, description: "Professional trading terminal" },
    { name: "Python", icon: Calculator, description: "Algorithmic trading & analysis" },
    { name: "Bloomberg Terminal", icon: PieChart, description: "Market data & analytics" },
    { name: "Risk Management", icon: Shield, description: "Custom risk algorithms" },
    { name: "Market Scanner", icon: Eye, description: "Real-time opportunity detection" }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Expertise & Skills</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive skill set built through years of market experience and continuous learning
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Icon className="w-6 h-6 text-primary" />
                    <CardTitle className="text-xl text-foreground">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trading Tools */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Trading Tools & Platforms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tradingTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-card shadow-card text-center">
            <CardContent className="p-6">
              <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">2.5+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card shadow-card text-center">
            <CardContent className="p-6">
              <Target className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">1000+</div>
              <div className="text-sm text-muted-foreground">Successful Trades</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card shadow-card text-center">
            <CardContent className="p-6">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">15+</div>
              <div className="text-sm text-muted-foreground">Markets Traded</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card shadow-card text-center">
            <CardContent className="p-6">
              <Zap className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">24/5</div>
              <div className="text-sm text-muted-foreground">Market Monitoring</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};