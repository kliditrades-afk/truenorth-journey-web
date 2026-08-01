import { skillCategories, tradingTools } from "@/data/skills";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const Skills = () => {
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: skillsRef, visibleItems: visibleSkills } = useStaggeredAnimation(skillCategories.length, 0);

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
        <div ref={skillsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-border">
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
      </div>
    </section>
  );
};
