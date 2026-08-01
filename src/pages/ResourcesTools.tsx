import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ExternalLink, Wrench } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { tradingTools } from "@/data/skills";

const ResourcesTools = () => {
  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>Resources and Tools for Prop Firm Traders | truenorthtradr</title>
        <meta
          name="description"
          content="The exact platforms, journals, backtesting and analytics tools used to trade prop firm accounts — with direct links and what each one is for."
        />
        <link rel="canonical" href="https://truenorthtradr.com/resources-and-tools" />
        <meta property="og:title" content="Resources and Tools for Prop Firm Traders | truenorthtradr" />
        <meta
          property="og:description"
          content="Platforms, journals, backtesting and analytics tools used for prop firm trading."
        />
        <meta property="og:url" content="https://truenorthtradr.com/resources-and-tools" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://truenorthtradr.com/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Resources and Tools",
                item: "https://truenorthtradr.com/resources-and-tools",
              },
            ],
          })}
        </script>
      </Helmet>
      <SystemStatusBar />
      <Navigation />

      <main className="pt-[78px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <header className="mb-10 sm:mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              // RESOURCE INDEX
            </span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <Wrench className="w-6 h-6 text-primary flex-shrink-0" />
              <h1 style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                Resources and <span className="metallic-accent">Tools</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-primary mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl font-body">
              The working stack — charting, execution, journaling, backtesting and sentiment data. No sponsorships
              disguised as advice: these are the tools actually in rotation.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0 border border-border max-w-6xl">
            {tradingTools.map((tool, index) => {
              const Icon = tool.icon;
              const isInternal = tool.link?.startsWith("/");

              const body = (
                <>
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 border border-border flex items-center justify-center bg-background">
                      {tool.logo ? (
                        <img
                          src={tool.logo}
                          alt={`${tool.name} logo`}
                          className="w-10 h-10 object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <Icon className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                      RES_{String(index + 1).padStart(3, "0")}
                    </span>
                  </div>

                  <h2 className="font-mono text-base font-bold text-foreground uppercase tracking-wider mb-1 break-words">
                    {tool.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed font-body">{tool.description}</p>

                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                    <span>{isInternal ? "View Details" : "Open Resource"}</span>
                    {!isInternal && <ExternalLink className="w-3.5 h-3.5" />}
                  </div>
                </>
              );

              const cls =
                "block p-6 sm:p-8 bg-card border-b border-r border-border -mr-[1px] -mb-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary";

              return isInternal ? (
                <Link key={tool.name} to={tool.link!} className={cls}>
                  {body}
                </Link>
              ) : (
                <a
                  key={tool.name}
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {body}
                </a>
              );
            })}
          </div>

          <div className="mt-10 p-6 border border-border bg-card max-w-6xl">
            <p className="font-mono text-xs text-muted-foreground">
              // Tools do not create an edge. Process does. Each item here only removes friction from an existing
              process.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default ResourcesTools;