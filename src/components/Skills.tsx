import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  Brain,
  Shield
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

      </div>
    </section>
  );
};