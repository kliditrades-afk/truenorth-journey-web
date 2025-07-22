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
    },
    {
      title: "Risk Management",
      icon: Shield,
    },
    {
      title: "Trading Psychology",
      icon: Brain,
    }
  ];

  const tradingTools = [
    { name: "TradingView", icon: LineChart, description: "Advanced charting platform" },
    { name: "MT5 / TradeLocker / cTrader", icon: Activity, description: "Professional trading terminals" },
    { name: "FXSSI", icon: Calculator, description: "Contrarian trading software" },
    { name: "Bloomberg Terminal", icon: PieChart, description: "Market data & analytics" },
    { name: "Risk Management", icon: Shield, description: "Position sizing & protection" },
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