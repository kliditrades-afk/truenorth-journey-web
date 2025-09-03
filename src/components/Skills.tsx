import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, Clock } from "lucide-react";
import { skillCategories, tradingTools } from "@/data/skills";
import { useNavigate } from "react-router-dom";

export const Skills = () => {
  const navigate = useNavigate();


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
              const isInternalLink = tool.link?.startsWith('/');
              
              const handleClick = () => {
                if (tool.link) {
                  if (isInternalLink) {
                    // Handle internal routing with React Router
                    navigate(tool.link);
                  } else {
                    // Handle external links
                    window.open(tool.link, '_blank');
                  }
                }
              };

              return (
                <Card 
                  key={index} 
                  className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                  onClick={handleClick}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                        {tool.logo ? (
                          <img 
                            src={tool.logo} 
                            alt={`${tool.name} logo`} 
                            className="w-12 h-12 object-contain"
                          />
                        ) : (
                          <Icon className="w-12 h-12 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};