import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ExternalLink, Wrench, FileText, Download, Users, Newspaper, LineChart, Terminal, Layers, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import {
  executionPlatforms,
  newsPlatforms,
  optionsFlowPlatforms,
  orderFlowPlatforms,
  type ResourceItem,
} from "@/data/resources";
type StudyMaterial = {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  category: string;
  file_path: string;
  file_name: string;
  file_size: number | null;
  author_name: string | null;
  author_image_url: string | null;
};

type Mentor = {
  id: string;
  name: string;
  handle: string | null;
  specialty: string | null;
  bio: string | null;
  avatar_url: string | null;
  twitter_url: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  website_url: string | null;
  free_material_url: string | null;
  free_material_label: string | null;
};

const SectionHead = ({
  tag,
  title,
  accent,
  icon: Icon,
  blurb,
  id,
}: {
  tag: string;
  title: string;
  accent: string;
  icon: typeof Wrench;
  blurb: string;
  id: string;
}) => (
  <header id={id} className="mb-6 scroll-mt-24">
    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// {tag}</span>
    <div className="flex items-center gap-2.5 mt-2 mb-3">
      <Icon className="w-4 h-4 text-primary flex-shrink-0" />
      <h2 className="font-mono text-base sm:text-lg font-bold uppercase tracking-wider text-foreground">
        {title} <span className="metallic-accent">{accent}</span>
      </h2>
    </div>
    <div className="w-12 h-[0.5px] bg-primary mb-3" />
    <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl font-body">{blurb}</p>
  </header>
);

const ResourceCard = ({ tool, index, prefix }: { tool: ResourceItem; index: number; prefix: string }) => {
  const Icon = tool.icon;
  return (
    <a
      href={tool.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-5 sm:p-6 bg-card border-b border-r border-border -mr-[1px] -mb-[1px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 border border-border flex items-center justify-center bg-background">
          {tool.logo ? (
            <img src={tool.logo} alt={`${tool.name} logo`} className="w-9 h-9 object-contain" loading="lazy" />
          ) : (
            Icon && <Icon className="w-5 h-5 text-primary" />
          )}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
          {prefix}_{String(index + 1).padStart(3, "0")}
        </span>
      </div>
      <h3 className="font-mono text-sm font-bold text-foreground uppercase tracking-wider mb-1 break-words">
        {tool.name}
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground mb-5 leading-relaxed font-body">{tool.description}</p>
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-primary">
        <span>Open Resource</span>
        <ExternalLink className="w-3 h-3" />
      </div>
    </a>
  );
};

const gridCls = "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-0 border border-border max-w-6xl";

const formatSize = (bytes: number | null) => {
  if (!bytes) return "—";
  const mb = bytes / 1024 / 1024;
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const ResourcesTools = () => {
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [clock, setClock] = useState(() => new Date().toISOString().slice(11, 19));
  const [activeSection, setActiveSection] = useState<string>("execution");

  // Live UTC clock for the terminal status bar
  useEffect(() => {
    const id = window.setInterval(() => setClock(new Date().toISOString().slice(11, 19)), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll-spy: highlights the section currently in view inside the index rail
  useEffect(() => {
    const ids = ["execution", "study", "news", "orderflow", "flow", "mentors"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    let active = true;
    (async () => {
      const [m, mn] = await Promise.all([
        supabase
          .from("study_materials")
          .select("id,slug,title,description,category,file_path,file_name,file_size,author_name,author_image_url")
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("mentors")
          .select(
            "id,name,handle,specialty,bio,avatar_url,twitter_url,youtube_url,instagram_url,website_url,free_material_url,free_material_label",
          )
          .eq("is_active", true)
          .order("display_order", { ascending: true }),
      ]);
      if (!active) return;
      setMaterials((m.data as StudyMaterial[]) ?? []);
      setMentors((mn.data as Mentor[]) ?? []);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Some rows store a full public URL instead of a storage object key.
  const resolveDirectUrl = (path: string) => (/^https?:\/\//i.test(path || "") ? path : "");

  const openMaterial = async (item: StudyMaterial) => {
    const direct = resolveDirectUrl(item.file_path);
    if (direct) {
      window.open(direct, "_blank", "noopener,noreferrer");
      return;
    }
    const { data, error } = await supabase.storage
      .from("study-materials")
      .createSignedUrl(item.file_path, 60 * 10);
    if (error || !data?.signedUrl) {
      toast({ title: "// FILE_UNAVAILABLE", description: "This document could not be opened.", variant: "destructive" });
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  const downloadMaterial = async (item: StudyMaterial) => {
    const base = item.file_name || item.title.replace(/\s+/g, "-").toLowerCase();
    const fileName = /\.[a-z0-9]{2,4}$/i.test(base) ? base : `${base}.pdf`;
    let url = "";
    const direct = resolveDirectUrl(item.file_path);
    if (direct) {
      url = `${direct}${direct.includes("?") ? "&" : "?"}download=${encodeURIComponent(fileName)}`;
    } else {
      const { data, error } = await supabase.storage
        .from("study-materials")
        .createSignedUrl(item.file_path, 60 * 10, { download: fileName });
      if (!error && data?.signedUrl) url = data.signedUrl;
    }
    if (!url) {
      toast({
        title: "// DOWNLOAD_FAILED",
        description: "This document could not be downloaded.",
        variant: "destructive",
      });
      return;
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast({ title: "// DOWNLOAD_STARTED", description: fileName });
  };

  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>Resources and Tools for Prop Firm Traders | truenorthtradr</title>
        <meta
          name="description"
          content="Execution and charting platforms, study material PDFs, news and economic calendar tools, options flow data and reliable mentors used for prop firm trading."
        />
        <link rel="canonical" href="https://truenorthtradr.com/resources-and-tools" />
        <meta property="og:title" content="Resources and Tools for Prop Firm Traders | truenorthtradr" />
        <meta
          property="og:description"
          content="Platforms, study PDFs, news tools, options flow and mentors used for prop firm trading."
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

      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <header className="mb-10 sm:mb-14 border border-border bg-card">
            {/* breadcrumb / terminal path bar */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              <span className="truncate">
                <a href="/" className="hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                  ~/truenorthtradr
                </a>
                <span className="text-border mx-1.5">/</span>
                <span className="text-primary">resources-and-tools</span>
              </span>
              <span className="flex items-center gap-2 flex-shrink-0">
                <span className="hidden sm:inline tabular-nums" aria-label="Coordinated Universal Time">
                  {clock} UTC
                </span>
                <span className="hidden sm:inline text-border">|</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500" aria-hidden />
                  {loading ? "SYNCING" : "INDEX_ONLINE"}
                </span>
              </span>
            </nav>

            <div className="p-4 sm:p-6">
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
                The working stack — execution, study material, macro data, order flow, options flow and the people worth
                learning from. No sponsorships disguised as advice: these are the tools actually in rotation.
              </p>
            </div>

            {/* metric strip */}
            <dl className="grid grid-cols-2 md:grid-cols-5 gap-0 border-t border-border">
              {[
                ["SECTIONS", "06", "indexed"],
                [
                  "PLATFORMS",
                  String(
                    executionPlatforms.length + newsPlatforms.length + orderFlowPlatforms.length + optionsFlowPlatforms.length,
                  ).padStart(2, "0"),
                  "external",
                ],
                ["DOCS", loading ? "--" : String(materials.length).padStart(2, "0"), "archive"],
                ["MENTORS", loading ? "--" : String(mentors.length).padStart(2, "0"), "roster"],
                [
                  "TOTAL_ENTRIES",
                  loading
                    ? "--"
                    : String(
                        executionPlatforms.length +
                          newsPlatforms.length +
                          orderFlowPlatforms.length +
                          optionsFlowPlatforms.length +
                          materials.length +
                          mentors.length,
                      ).padStart(2, "0"),
                  "aggregate",
                ],
              ].map(([label, value, note]) => (
                <div key={label} className="px-4 py-3 border-r border-b border-border -mr-[1px] -mb-[1px]">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{label}</dt>
                  <dd className="font-mono text-lg font-bold tabular-nums text-foreground mt-0.5">{value}</dd>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">// {note}</p>
                </div>
              ))}
            </dl>

            {/* Section index — scroll-spy jump rail */}
            <nav aria-label="Section index" className="border-t border-border">
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0">
                {[
                  ["execution", "01", "EXECUTION"],
                  ["study", "02", "STUDY_MATERIAL"],
                  ["news", "03", "NEWS_CALENDAR"],
                  ["orderflow", "04", "ORDER_FLOW"],
                  ["flow", "05", "OPTIONS_FLOW"],
                  ["mentors", "06", "MENTORS"],
                ].map(([id, num, label]) => {
                  const active = activeSection === id;
                  return (
                    <li key={id} className="border-r border-b border-border -mr-[1px] -mb-[1px]">
                      <a
                        href={`#${id}`}
                        aria-current={active ? "true" : undefined}
                        className={`flex items-center gap-2 px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                          active ? "text-primary bg-muted/40" : "text-muted-foreground hover:text-primary"
                        }`}
                      >
                        <span className="tabular-nums text-border">{num}</span>
                        <span className="truncate">{label}</span>
                        <span className={`ml-auto w-1 h-1 flex-shrink-0 ${active ? "bg-primary" : "bg-transparent"}`} aria-hidden />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </header>

          {/* 1. EXECUTION & CHARTING */}
          <section className="mb-14 sm:mb-20">
            <SectionHead
              id="execution"
              tag="SECTION 01"
              title="Execution &amp; Charting"
              accent="Platforms"
              icon={Terminal}
              blurb="Where analysis is drawn and orders are sent. Prop firm accounts are almost always served through one of these terminals."
            />
            <div className={gridCls}>
              {executionPlatforms.map((tool, i) => (
                <ResourceCard key={tool.name} tool={tool} index={i} prefix="EXE" />
              ))}
            </div>
          </section>

          {/* 2. STUDY MATERIALS */}
          <section className="mb-14 sm:mb-20">
            <SectionHead
              id="study"
              tag="SECTION 02"
              title="Study"
              accent="Materials"
              icon={FileText}
              blurb="Downloadable PDF documents — playbooks, risk models and process notes. Served directly from the archive."
            />
            <div className="border border-border max-w-6xl bg-card">
              {loading ? (
                <div className="p-6 font-mono text-xs text-muted-foreground">&gt; loading archive...</div>
              ) : materials.length === 0 ? (
                <div className="p-6 font-mono text-xs text-muted-foreground">
                  &gt; archive empty — documents pending upload.
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {materials.map((item, i) => (
                    <li key={item.id}>
                      <div className="w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                        <span className="flex items-center gap-2 w-auto sm:w-28 flex-shrink-0">
                          {item.author_image_url ? (
                            <img
                              src={item.author_image_url}
                              alt={item.author_name ? `${item.author_name}, creator of ${item.title}` : `Creator of ${item.title}`}
                              loading="lazy"
                              className="w-10 h-10 object-cover border border-border"
                              style={{ borderRadius: 0 }}
                            />
                          ) : (
                            <span className="w-10 h-10 border border-border flex items-center justify-center font-mono text-[10px] text-muted-foreground">
                              {(item.author_name || "?").slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground leading-tight break-words">
                            {item.author_name || `DOC_${String(i + 1).padStart(3, "0")}`}
                          </span>
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-mono text-sm font-bold uppercase tracking-wider text-foreground break-words">
                            {item.title}
                          </span>
                          {item.description && (
                            <span className="block text-xs text-muted-foreground font-body mt-1">
                              {item.description}
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex-shrink-0">
                          {item.category} // PDF // {formatSize(item.file_size)}
                        </span>
                        <span className="flex items-stretch gap-0 flex-shrink-0">
                          {item.slug ? (
                            <Link
                              to={`/study/${item.slug}`}
                              aria-label={`Read ${item.title} on its own page`}
                              className="flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                              style={{ borderRadius: 0 }}
                            >
                              <BookOpen className="w-3 h-3" />
                              Read
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openMaterial(item)}
                              aria-label={`Open ${item.title} in a new tab`}
                              className="flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                              style={{ borderRadius: 0 }}
                            >
                              <FileText className="w-3 h-3" />
                              View
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => downloadMaterial(item)}
                            aria-label={`Download ${item.title} as PDF`}
                            className="flex items-center gap-1.5 border border-border border-l-0 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                            style={{ borderRadius: 0 }}
                          >
                            <Download className="w-3 h-3" />
                            Download
                          </button>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* 3. NEWS & ECONOMIC CALENDAR */}
          <section className="mb-14 sm:mb-20">
            <SectionHead
              id="news"
              tag="SECTION 03"
              title="News &amp; Economic Calendar"
              accent="Platforms"
              icon={Newspaper}
              blurb="Macro event timing and sentiment context. Used to decide when not to be in the market."
            />
            <div className={gridCls}>
              {newsPlatforms.map((tool, i) => (
                <ResourceCard key={tool.name} tool={tool} index={i} prefix="NWS" />
              ))}
            </div>
          </section>

          {/* 4. ORDER FLOW */}
          <section className="mb-14 sm:mb-20">
            <SectionHead
              id="orderflow"
              tag="SECTION 04"
              title="Order Flow"
              accent="Softwares"
              icon={Layers}
              blurb="Depth-of-market tooling: Level 2 ladders, footprint and live liquidity tracking."
            />
            <div className={gridCls}>
              {orderFlowPlatforms.map((tool, i) => (
                <ResourceCard key={tool.name} tool={tool} index={i} prefix="ORD" />
              ))}
            </div>
          </section>

          {/* 5. OPTIONS FLOW */}
          <section className="mb-14 sm:mb-20">
            <SectionHead
              id="flow"
              tag="SECTION 05"
              title="Options Flow"
              accent="Platforms"
              icon={LineChart}
              blurb="Institutional positioning: unusual options activity, dark pool prints and flow-based bias."
            />
            <div className={gridCls}>
              {optionsFlowPlatforms.map((tool, i) => (
                <ResourceCard key={tool.name} tool={tool} index={i} prefix="FLW" />
              ))}
            </div>
          </section>

          {/* 5. MENTORS */}
          <section className="mb-10 sm:mb-14">
            <SectionHead
              id="mentors"
              tag="SECTION 06"
              title="Reliable"
              accent="Mentors"
              icon={Users}
              blurb="Traders whose public material holds up under scrutiny. Social pages and any free material they publish."
            />
            <div className={gridCls}>
              {loading ? (
                <div className="p-6 font-mono text-xs text-muted-foreground col-span-full">
                  &gt; loading roster...
                </div>
              ) : mentors.length === 0 ? (
                <div className="p-6 font-mono text-xs text-muted-foreground col-span-full">
                  &gt; roster empty — entries pending.
                </div>
              ) : (
                mentors.map((mentor, i) => {
                  const socials = [
                    ["X", mentor.twitter_url],
                    ["YOUTUBE", mentor.youtube_url],
                    ["INSTAGRAM", mentor.instagram_url],
                    ["WEBSITE", mentor.website_url],
                  ].filter(([, url]) => !!url) as [string, string][];

                  return (
                    <article
                      key={mentor.id}
                      className="p-5 sm:p-6 bg-card border-b border-r border-border -mr-[1px] -mb-[1px]"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 border border-border flex items-center justify-center bg-background overflow-hidden">
                          {mentor.avatar_url ? (
                            <img
                              src={mentor.avatar_url}
                              alt={`${mentor.name} portrait`}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <Users className="w-5 h-5 text-primary" />
                          )}
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                          MTR_{String(i + 1).padStart(3, "0")}
                        </span>
                      </div>

                      <h3 className="font-mono text-sm font-bold text-foreground uppercase tracking-wider break-words">
                        {mentor.name}
                      </h3>
                      {mentor.handle && (
                        <p className="font-mono text-[10px] text-muted-foreground mt-0.5">{mentor.handle}</p>
                      )}
                      {mentor.specialty && (
                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary mt-2">
                          {mentor.specialty}
                        </p>
                      )}
                      {mentor.bio && (
                        <p className="text-xs sm:text-sm text-muted-foreground mt-3 leading-relaxed font-body">
                          {mentor.bio}
                        </p>
                      )}

                      {socials.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-0 border border-border">
                          {socials.map(([label, url]) => (
                            <a
                              key={label}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground border-r border-border last:border-r-0 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                            >
                              {label}
                            </a>
                          ))}
                        </div>
                      )}

                      {mentor.free_material_url && (
                        <a
                          href={mentor.free_material_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                        >
                          <span>{mentor.free_material_label || "Free Material"}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>

          <div className="p-6 border border-border bg-card max-w-6xl">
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
