import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skillCategories, tradingTools } from "@/data/skills";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const Skills = () => {
  const navigate = useNavigate();
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: skillsRef, visibleItems: visibleSkills } = useStaggeredAnimation(skillCategories.length, 100);
  const platformsAnimation = useScrollAnimation({ delay: 100 });
  const { elementRef: toolsRef, visibleItems: visibleTools } = useStaggeredAnimation(tradingTools.length, 80);

  return (
    <section id="skills" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'var(--pattern-grid)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={headerAnimation.elementRef}
          className={`text-center mb-16 scroll-fade-up ${headerAnimation.isVisible ? 'visible' : ''}`}
        >
          <Badge variant="secondary" className="mb-4 glass-morphism border border-primary/30">Expertise & Skills</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive skill set built through years of market experience
          </p>
        </div>

        {/* Skills Bento Grid */}
        <div ref={skillsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index} 
                className={`group relative glass-morphism rounded-2xl p-8 interactive-card border border-primary/10 overflow-hidden scroll-scale-in ${visibleSkills.has(index) ? 'visible' : ''}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-primary rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="relative z-10">
                  <Icon className="w-12 h-12 text-primary mb-4 icon-hover" />
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{category.title}</h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trading Tools Bento Grid */}
        <div className="mb-16">
          <h3 
            ref={platformsAnimation.elementRef}
            className={`text-3xl font-bold text-foreground mb-8 text-center scroll-fade-up ${platformsAnimation.isVisible ? 'visible' : ''}`}
          >
            Trading <span className="bg-gradient-accent bg-clip-text text-transparent">Platforms</span>
          </h3>
          
          {/* Bento Grid Layout */}
          <div ref={toolsRef} className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {tradingTools.map((tool, index) => {
              const Icon = tool.icon;
              const isInternalLink = tool.link?.startsWith('/');
              
              const handleClick = () => {
                if (tool.link) {
                  if (isInternalLink) {
                    navigate(tool.link);
                  } else {
                    window.open(tool.link, '_blank');
                  }
                }
              };

              // Bento layout pattern: varied sizes
              const getGridClasses = () => {
                if (index === 0) return "md:col-span-6 lg:col-span-7"; // Large card
                if (index === 1) return "md:col-span-6 lg:col-span-5"; // Medium card
                if (index === 2) return "md:col-span-3 lg:col-span-4"; // Small card
                return "md:col-span-3 lg:col-span-4"; // Default
              };

              return (
                <div 
                  key={index}
                  className={`${getGridClasses()} group relative glass-morphism rounded-2xl p-6 interactive-card cursor-pointer border border-primary/10 overflow-hidden ripple-effect scroll-fade-in ${visibleTools.has(index) ? 'visible' : ''}`}
                  onClick={handleClick}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-primary rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 glass-morphism rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors border border-primary/20">
                        {tool.logo ? (
                          <img 
                            src={tool.logo} 
                            alt={`${tool.name} logo`} 
                            className="w-12 h-12 object-contain"
                          />
                        ) : (
                          <Icon className="w-10 h-10 text-primary" />
                        )}
                      </div>
                      
                      {index === 0 && (
                        <div className="flex-1">
                          <h4 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">{tool.name}</h4>
                          <p className="text-muted-foreground">{tool.description}</p>
                        </div>
                      )}
                    </div>
                    
                    {index !== 0 && (
                      <>
                        <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
