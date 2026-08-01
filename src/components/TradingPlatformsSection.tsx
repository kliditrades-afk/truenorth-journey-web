import { tradingTools } from "@/data/skills";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const TradingPlatformsSection = () => {
  const navigate = useNavigate();

  return (
    <section id="platforms" className="py-20 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10">
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground">
            // STACK MANIFEST
          </span>
          <h2 className="text-foreground mt-2 mb-4">
            Trading Platforms &amp; <span className="metallic-accent">Resources</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border border-border">
          {tradingTools.map((tool, index) => {
            const Icon = tool.icon;
            const isInternalLink = tool.link?.startsWith("/");

            const handleClick = () => {
              if (!tool.link) return;
              if (isInternalLink) navigate(tool.link);
              else window.open(tool.link, "_blank", "noopener,noreferrer");
            };

            return (
              <button
                type="button"
                key={index}
                onClick={handleClick}
                className="text-left p-6 bg-card border-b border-r border-border -mr-[1px] -mb-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <div className="flex items-center justify-between mb-3">
                  {tool.logo ? (
                    <img
                      src={tool.logo}
                      alt={`${tool.name} logo`}
                      className="w-10 h-10 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <Icon className="w-8 h-8 text-primary" />
                  )}
                  <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-mono text-sm font-bold text-foreground mb-1">{tool.name}</h3>
                <p className="text-xs text-muted-foreground font-body">{tool.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <Link to="/resources-and-tools" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="font-mono text-xs uppercase tracking-wider border border-border rounded-none w-full sm:w-auto justify-center"
            >
              Resources and Tools
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};