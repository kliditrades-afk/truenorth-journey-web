import { skillCategories, tradingTools } from "@/data/skills";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const Skills = () => {
  const navigate = useNavigate();
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: skillsRef, visibleItems: visibleSkills } = useStaggeredAnimation(skillCategories.length, 0);
  const platformsAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: toolsRef, visibleItems: visibleTools } = useStaggeredAnimation(tradingTools.length, 0);

  return (
    <section id="skills" className="py-20 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div ref={headerAnimation.elementRef} className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Expertise & Skills</span>
          <h2 className="text-foreground mt-2 mb-4">
            Trading <span className="metallic-accent">Expertise</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary" />
        </div>

        {/* Skills Grid */}
        <div ref={skillsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-border mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index} 
                className={`p-8 bg-card ${index < skillCategories.length - 1 ? 'border-b lg:border-b-0 lg:border-r border-border' : ''}`}
              >
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-mono text-sm font-bold text-foreground">{category.title}</h3>
              </div>
            );
          })}
        </div>

        {/* Trading Tools */}
        <div className="mb-16">
          <h3 ref={platformsAnimation.elementRef} className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">
            Trading <span className="metallic-accent">Platforms</span>
          </h3>
          
          <div ref={toolsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-border">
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

              return (
                <div 
                  key={index}
                  className={`p-6 bg-card cursor-pointer border-b lg:border-b-0 ${index < tradingTools.length - 1 ? 'lg:border-r' : ''} border-border`}
                  onClick={handleClick}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {tool.logo ? (
                      <img src={tool.logo} alt={`${tool.name} logo`} className="w-10 h-10 object-contain" />
                    ) : (
                      <Icon className="w-8 h-8 text-primary" />
                    )}
                  </div>
                  <h4 className="font-mono text-sm font-bold text-foreground mb-1">{tool.name}</h4>
                  <p className="text-xs text-muted-foreground">{tool.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
