import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Home, TrendingUp, Award, Target, User, Mail, Tag, Building2, AlertTriangle, ChevronDown, ChevronRight, BarChart3, Wrench, BookOpen, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CommandPalette, useCommandPalette } from "./CommandPalette";
import { useCurrentPnL, formatPnL } from "@/hooks/use-current-pnl";
import tntAssistIcon from "@/assets/tnt-assist-icon.jpeg";
import navTradingGraphic from "@/assets/nav-trading.jpg";
import navPropFirmsGraphic from "@/assets/nav-propfirms.jpg";
import navResourcesGraphic from "@/assets/nav-resources.jpg";

interface DropdownItem {
  name: string;
  href: string;
  icon: React.ElementType;
  description?: string;
}

interface NavGroup {
  label: string;
  items: DropdownItem[];
  graphic?: string;
  schematic?: string;
  meta?: { label: string; value: string }[];
  featuredContent?: {
    title: string;
    description: string;
    href: string;
    image: string;
    badge: string;
    external?: boolean;
  };
}

const MenuSkeleton = () => (
  <div className="p-3 space-y-2" aria-hidden>
    {[0, 1, 2].map((i) => (
      <div key={i} className="flex items-center gap-2.5 border border-dashed border-border/60 px-2 py-2">
        <div className="h-2 w-5 bg-muted" />
        <div className="h-3 w-3 bg-muted" />
        <div className="flex-1 space-y-1">
          <div className="h-2 w-1/2 bg-muted" />
          <div className="h-2 w-2/3 bg-muted/60" />
        </div>
      </div>
    ))}
  </div>
);

const MenuEmptyState = ({ query }: { query: string }) => (
  <div className="px-3 py-6 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
    <div className="border border-dashed border-border px-3 py-4 text-center">
      <span className="block text-foreground">// no_matches</span>
      <span className="block mt-1 break-all">query: "{query || "—"}"</span>
      <span className="block mt-1">try ctrl+k for all routes</span>
    </div>
  </div>
);

const MegaMenu = ({ 
  label, 
  items, 
  isActive,
  graphic,
  schematic,
  meta,
  loading = false,
}: { 
  label: string;
  items: DropdownItem[]; 
  isActive: (href: string) => boolean;
  graphic?: string;
  schematic?: string;
  meta?: { label: string; value: string }[];
  loading?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const menuId = `megamenu-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const searchId = `${menuId}-search`;

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.description ?? "").toLowerCase().includes(q) ||
      item.href.toLowerCase().includes(q)
    );
  });

  const open = (focusSearch = false) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
    if (focusSearch) requestAnimationFrame(() => searchRef.current?.focus());
  };

  const close = (returnFocus = false) => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
    if (returnFocus) triggerRef.current?.focus();
  };

  const handleMouseEnter = () => open();
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => close(), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (activeIndex >= 0) itemRefs.current[activeIndex]?.focus();
  }, [activeIndex]);

  // Close on outside click / focus leaving the menu.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  const move = (dir: 1 | -1) => {
    if (filtered.length === 0) return;
    setActiveIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return filtered.length - 1;
      if (next >= filtered.length) return 0;
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        if (isOpen) {
          e.preventDefault();
          close(true);
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          open();
          setActiveIndex(0);
        } else move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) {
          open();
          setActiveIndex(filtered.length - 1);
        } else move(-1);
        break;
      case "Home":
        if (isOpen && activeIndex >= 0) {
          e.preventDefault();
          setActiveIndex(0);
        }
        break;
      case "End":
        if (isOpen && activeIndex >= 0) {
          e.preventDefault();
          setActiveIndex(filtered.length - 1);
        }
        break;
      case "Tab":
        if (isOpen) close();
        break;
    }
  };

  const hasActiveItem = items.some(item => isActive(item.href));

  return (
    <div 
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        id={`${menuId}-trigger`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls={menuId}
        aria-label={`${label} menu, ${items.length} links`}
        onClick={() => (isOpen ? close(true) : open(true))}
        className={`flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider border-b-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
          hasActiveItem ? 'text-foreground border-primary' : 'text-muted-foreground border-transparent'
        }`}
      >
        {label}
        <ChevronDown className={`w-3 h-3 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 pt-1 z-50">
          <div
            id={menuId}
            role="group"
            aria-labelledby={`${menuId}-trigger`}
            className="bg-card border border-border w-[560px]"
          >
            <div className="px-3 py-1.5 border-b border-border font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground flex items-center justify-between gap-4">
              <span>
                // {label.toLowerCase().replace(/\s+/g, "_")} &nbsp;[{String(filtered.length).padStart(2, "0")}/{String(items.length).padStart(2, "0")}]
              </span>
              <span className="flex items-center gap-1.5 text-primary">
                <span className="w-1 h-1 bg-primary" aria-hidden />
                {loading ? "loading_index" : "index_loaded"}
              </span>
            </div>

            {/* Quick search */}
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <Search className="w-3 h-3 text-muted-foreground" aria-hidden />
              <label htmlFor={searchId} className="sr-only">
                Search {label} links
              </label>
              <input
                ref={searchRef}
                id={searchId}
                type="text"
                value={query}
                autoComplete="off"
                placeholder="filter routes…"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(-1);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered.length > 0) {
                    e.preventDefault();
                    itemRefs.current[0]?.click();
                  }
                }}
                className="flex-1 bg-transparent border-0 p-0 font-mono text-[11px] uppercase tracking-wider text-foreground placeholder:text-muted-foreground focus:outline-none"
                style={{ borderRadius: 0 }}
              />
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">esc</span>
            </div>

            <div className="grid grid-cols-[1fr_220px]">
              <div className="border-r border-border" role="none">
            {loading ? (
              <MenuSkeleton />
            ) : filtered.length === 0 ? (
              <MenuEmptyState query={query} />
            ) : (
              filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const isExternal = item.href.includes('#');
              
              const className = `flex items-start gap-2.5 px-3 py-2.5 text-xs font-mono w-full text-left border-b border-border/50 last:border-b-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary ${
                active ? 'text-primary bg-primary/5' : 'text-foreground'
              }`;

              const content = (
                <>
                  <span className="tabular-nums text-[10px] text-muted-foreground pt-[2px] w-5 flex-shrink-0" aria-hidden>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Icon className="w-3.5 h-3.5 flex-shrink-0 mt-[1px]" aria-hidden />
                  <span className="min-w-0">
                    <span className="block uppercase tracking-wider">{item.name}</span>
                    {item.description && (
                      <span className="block text-[10px] text-muted-foreground">// {item.description}</span>
                    )}
                  </span>
                  {active && (
                    <>
                      <span className="ml-auto w-1 h-1 bg-primary flex-shrink-0 mt-1.5" aria-hidden />
                      <span className="sr-only">(current page)</span>
                    </>
                  )}
                </>
              );

              const shared = {
                ref: (el: HTMLAnchorElement | null) => { itemRefs.current[idx] = el; },
                className,
                onClick: () => close(),
                "aria-current": active ? ("page" as const) : undefined,
              };

              return isExternal ? (
                <a key={item.name} href={item.href} {...shared}>{content}</a>
              ) : (
                <Link key={item.name} to={item.href} {...shared}>{content}</Link>
              );
            })
            )}
              </div>

              {/* Schematic preview panel */}
              <div className="flex flex-col">
                <div className="relative border-b border-border bg-background">
                  {graphic && (
                    <img
                      src={graphic}
                      alt=""
                      width={1024}
                      height={640}
                      loading="lazy"
                      className="w-full h-[104px] object-cover opacity-80 grayscale contrast-125"
                    />
                  )}
                  <span className="absolute left-2 top-2 border border-border bg-card/90 px-1.5 py-[1px] font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                    {schematic ?? "fig.00"}
                  </span>
                </div>
                <div className="p-2.5 space-y-1.5">
                  {loading
                    ? [0, 1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between gap-2" aria-hidden>
                          <div className="h-2 w-14 bg-muted" />
                          <div className="h-2 w-8 bg-muted/60" />
                        </div>
                      ))
                    : (meta ?? []).length === 0
                    ? (
                        <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                          // no_telemetry
                        </p>
                      )
                    : (meta ?? []).map((m) => (
                        <div key={m.label} className="flex items-baseline justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.15em]">
                          <span className="text-muted-foreground">{m.label}</span>
                          <span className="tabular-nums text-foreground">{m.value}</span>
                        </div>
                      ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground flex items-center justify-between">
              <span>↑↓: browse &nbsp;│&nbsp; enter: open &nbsp;│&nbsp; esc: dismiss</span>
              <span className="text-foreground">ctrl+k for all routes</span>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {loading
                ? `Loading ${label} links`
                : `${filtered.length} of ${items.length} ${label} links shown`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};


const NavLink = ({ 
  href, 
  children, 
  isActive, 
  isExternal = false 
}: { 
  href: string; 
  children: React.ReactNode; 
  isActive: boolean;
  isExternal?: boolean;
}) => {
  const className = `px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider border-b-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
    isActive ? 'text-foreground border-primary' : 'text-muted-foreground border-transparent'
  }`;

  return isExternal ? (
    <a href={href} className={className} aria-current={isActive ? 'page' : undefined}>{children}</a>
  ) : (
    <Link to={href} className={className} aria-current={isActive ? 'page' : undefined}>{children}</Link>
  );
};

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState("");
  const mobileListRef = useRef<HTMLDivElement>(null);

  // Arrow-key roving focus across all links in the mobile drawer.
  const handleMobileKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = Array.from(
      mobileListRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []
    );
    if (links.length === 0) return;
    e.preventDefault();
    const current = links.indexOf(document.activeElement as HTMLElement);
    const dir = e.key === "ArrowDown" ? 1 : -1;
    const next = (current + dir + links.length) % links.length;
    links[next]?.focus();
  };

  const location = useLocation();
  const { open: paletteOpen, setOpen: setPaletteOpen } = useCommandPalette();
  const { pnl, loading: pnlLoading } = useCurrentPnL();
  const [progress, setProgress] = useState(0);

  // Read progress rail: shows how far down the current document the visitor is.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    if (path.includes('#')) return location.hash === path.split('/')[1];
    return location.pathname === path;
  };

  const navGroups: NavGroup[] = [
    {
      label: "Trading",
      graphic: navTradingGraphic,
      schematic: "fig.01 / equity_curve",
      meta: [
        { label: "expectancy", value: "$400" },
        { label: "sharpe", value: "0.43" },
        { label: "trades / mo", value: "20–40" },
        { label: "data", value: "verified" },
      ],
      items: [
        { name: "Performance", href: "/#detailed-statistics", icon: TrendingUp, description: "Track metrics" },
        { name: "Detailed Stats", href: "/detailed-stats", icon: BarChart3, description: "In-depth analytics" },
        { name: "Skills", href: "/#skills", icon: Target, description: "Trading skillset" },
      ],
    },
    {
      label: "Prop Firms",
      graphic: navPropFirmsGraphic,
      schematic: "fig.02 / account_certs",
      meta: [
        { label: "firms logged", value: "live" },
        { label: "certificates", value: "vault" },
        { label: "rule flags", value: "audited" },
        { label: "bias", value: "none" },
      ],
      items: [
        { name: "Experience", href: "/prop-experience", icon: Building2, description: "Reviews & insights" },
        { name: "Bad Rules", href: "/bad-prop-rules", icon: AlertTriangle, description: "Rules to avoid" },
        { name: "Achievements", href: "/more-achievements", icon: Award, description: "Milestones" },
      ],
    },
    {
      label: "Resources",
      graphic: navResourcesGraphic,
      schematic: "fig.03 / toolchain",
      meta: [
        { label: "platforms", value: "mt5 / ct" },
        { label: "study docs", value: "pdf" },
        { label: "order flow", value: "active" },
        { label: "codes", value: "partner" },
      ],
      items: [
        { name: "Discounts", href: "/discounts", icon: Tag, description: "Promo codes" },
        { name: "Resources & Tools", href: "/resources-and-tools", icon: Wrench, description: "Platforms, study docs, order flow, mentors" },

      ],
      featuredContent: {
        title: "The Trading Pit",
        description: "Save up to 20% with my code",
        href: "https://www.thetradingpit.com/?cxd=35884_391935&bta=35884&nci=5659",
        image: "/lovable-uploads/trading-pit-logo.jpeg",
        badge: "Partner",
        external: true
      }
    }
  ];

  // Breadcrumb context strip — resolves the current route to a terminal-style path.
  const breadcrumbLabel = (() => {
    if (location.pathname === "/") return "terminal";
    for (const g of navGroups) {
      for (const i of g.items) {
        if (!i.href.includes("#") && location.pathname.startsWith(i.href)) return `${g.label.toLowerCase().replace(/\s+/g, "_")}/${i.name.toLowerCase().replace(/\s+/g, "_")}`;
      }
    }
    return location.pathname.replace(/^\//, "").replace(/\//g, " › ").replace(/-/g, "_");
  })();

  const mq = mobileQuery.trim().toLowerCase();
  const mobileFilteredGroups: NavGroup[] = mq
    ? navGroups
        .map((g) => ({
          ...g,
          items: g.items.filter(
            (i) =>
              i.name.toLowerCase().includes(mq) ||
              (i.description ?? "").toLowerCase().includes(mq) ||
              i.href.toLowerCase().includes(mq)
          ),
        }))
        .filter((g) => g.items.length > 0)
    : navGroups;


  return (
    <nav className="fixed top-[22px] left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center min-w-0" aria-label="truenorthtradr home">
            <div className="flex items-center leading-none min-w-0">
              <span className="font-mono text-xs sm:text-sm md:text-base font-bold tracking-tight sm:tracking-tighter text-foreground uppercase truncate sm:whitespace-nowrap">
                truenorth<span className="text-primary">tradr</span>
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-0">
            <NavLink href="/" isActive={isActive('/')}>Home</NavLink>

            {navGroups.map((group) => (
              <MegaMenu 
                key={group.label} 
                label={group.label} 
                items={group.items} 
                isActive={isActive}
                graphic={group.graphic}
                schematic={group.schematic}
                meta={group.meta}
              />
            ))}

            <NavLink href="/blog" isActive={isActive('/blog')}>Blog</NavLink>
            <NavLink href="/#about" isActive={isActive('/#about')} isExternal>About</NavLink>
            <NavLink href="/#contact" isActive={isActive('/#contact')} isExternal>Contact</NavLink>

            <div className="ml-4 pl-4 border-l border-border flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="flex items-center gap-2.5 border border-border bg-card px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                style={{ borderRadius: 0 }}
              >
                <Search className="w-3.5 h-3.5" />
                <span>jump to...</span>
                <span className="border border-border px-1 text-[9px] text-primary">CTRL K</span>
              </button>

              {/* Telemetry metric */}
              <div className="hidden xl:flex flex-col items-end border-l border-border pl-4 leading-none" aria-hidden>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">current_pnl</span>
                <span
                  className={`mt-1 font-mono text-xs font-bold tabular-nums ${
                    pnlLoading || pnl === null
                      ? "text-muted-foreground"
                      : pnl >= 0
                        ? "text-success"
                        : "text-destructive"
                  }`}
                >
                  {pnlLoading || pnl === null ? "--" : formatPnL(pnl)}
                </span>
              </div>

              <ThemeToggle />
              <Link to="/detailed-stats">
                <Button size="sm" className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider px-4 py-2">
                  <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
                  Stats
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile */}
          <div className="lg:hidden flex items-center justify-end gap-1 sm:gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 border border-border bg-background"
              style={{ borderRadius: 0 }}
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
            </button>
            <button
              onClick={() => window.dispatchEvent(new Event('tnt-assist-open'))}
              className="inline-flex items-center justify-center gap-1 h-8 px-1.5 sm:h-9 sm:px-2 border border-[#E627C0] dark:border-[#15D3DF] bg-background"
              aria-label="Open TNT Assist terminal"
              style={{ borderRadius: 0 }}
            >
              <img src={tntAssistIcon} alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4 object-cover" />
              <span
                className="hidden sm:inline text-[9px] font-bold uppercase tracking-[0.06em] text-[#E627C0] dark:text-[#15D3DF] leading-none whitespace-nowrap"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                [ tnt ]
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            </button>

            <ThemeToggle />
            
            <Sheet open={isMenuOpen} onOpenChange={(o) => { setIsMenuOpen(o); if (!o) setMobileQuery(""); }}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2" aria-label="Open navigation menu">
                  <Menu className="w-5 h-5" aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                hideCloseButton
                className="w-[88vw] max-w-sm p-0 bg-background flex flex-col"
              >
                <SheetHeader className="p-6 pb-4 border-b border-border">
                  <SheetTitle className="font-display text-lg font-black tracking-tighter lowercase text-foreground">
                    truenorthtradr
                  </SheetTitle>
                </SheetHeader>

                {/* Quick search */}
                <div className="flex items-center gap-2 border-b border-border px-6 py-3">
                  <Search className="w-3.5 h-3.5 text-muted-foreground" aria-hidden />
                  <label htmlFor="mobile-nav-search" className="sr-only">Search navigation links</label>
                  <input
                    id="mobile-nav-search"
                    type="text"
                    value={mobileQuery}
                    autoComplete="off"
                    placeholder="filter routes…"
                    onChange={(e) => setMobileQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        e.preventDefault();
                        mobileQuery ? setMobileQuery("") : setIsMenuOpen(false);
                      }
                    }}
                    className="flex-1 bg-transparent border-0 p-0 font-mono text-xs uppercase tracking-wider text-foreground placeholder:text-muted-foreground focus:outline-none"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <div
                  ref={mobileListRef}
                  onKeyDown={handleMobileKeyDown}
                  className="flex-1 py-4 overflow-y-auto overscroll-contain"
                >
                  {!mobileQuery && (
                  <div className="px-4 mb-2">
                    <Link 
                      to="/" 
                      onClick={() => setIsMenuOpen(false)}
                      aria-current={isActive('/') ? 'page' : undefined}
                      className={`flex items-center gap-3 px-4 py-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                        isActive('/') ? 'text-primary' : ''
                      }`}
                    >
                      <Home className="w-5 h-5" aria-hidden />
                      <span className="font-semibold">Home</span>
                    </Link>
                  </div>
                  )}

                  {mobileFilteredGroups.length === 0 && (
                    <div className="px-6 py-8">
                      <div className="border border-dashed border-border px-4 py-6 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                        <span className="block text-foreground">// no_matches</span>
                        <span className="block mt-1 break-all">query: "{mobileQuery}"</span>
                      </div>
                    </div>
                  )}

                  {mobileFilteredGroups.map((group) => (
                    <div key={group.label} className="px-4 py-3">
                      {group.graphic && (
                        <div className="relative border border-border mb-2">
                          <img
                            src={group.graphic}
                            alt=""
                            width={1024}
                            height={640}
                            loading="lazy"
                            className="w-full h-[54px] object-cover opacity-70 grayscale contrast-125"
                          />
                          <span className="absolute left-1.5 top-1.5 border border-border bg-card/90 px-1 py-[1px] font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                            {group.schematic}
                          </span>
                        </div>
                      )}
                      <div className="px-4 pb-2 flex items-baseline justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                          // {group.label}
                        </span>
                        <span className="font-mono text-[9px] tabular-nums text-muted-foreground">
                          [{String(group.items.length).padStart(2, "0")}]
                        </span>
                      </div>
                      <div className="space-y-0 border-l border-dashed border-[var(--blueprint-line)] ml-4">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = isActive(item.href);
                          const isHashLink = item.href.includes('#');
                          
                          const className = `flex items-center gap-3 px-4 py-2.5 font-mono text-sm ${
                            active ? 'text-primary' : ''
                          }`;

                          const handleHashClick = (e: React.MouseEvent) => {
                            e.preventDefault();
                            setIsMenuOpen(false);
                            const hash = item.href.split('#')[1];
                            const basePath = item.href.split('#')[0] || '/';
                            
                            if (location.pathname === basePath || (basePath === '/' && location.pathname === '/')) {
                              setTimeout(() => {
                                const el = document.getElementById(hash);
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }, 350);
                            } else {
                              window.location.href = item.href;
                            }
                          };

                          const content = (
                            <>
                              <Icon className="w-4 h-4" />
                              <span>{item.name}</span>
                            </>
                          );

                          return isHashLink ? (
                            <a key={item.name} href={item.href} className={className} onClick={handleHashClick}>{content}</a>
                          ) : (
                            <Link key={item.name} to={item.href} className={className} onClick={() => setIsMenuOpen(false)}>{content}</Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div className="px-4 py-3 border-t border-border">
                    <div className="px-4 pb-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Info</span>
                    </div>
                    <div className="space-y-0 border-l border-dashed border-[var(--blueprint-line)] ml-4">
                      <Link
                        to="/blog"
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-2.5 font-mono text-sm ${
                          isActive('/blog') ? 'text-primary' : ''
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Blog</span>
                      </Link>
                    </div>
                    <div className="space-y-0 border-l border-dashed border-[var(--blueprint-line)] ml-4">
                      <a 
                        href="/#about" 
                        onClick={(e) => {
                          e.preventDefault();
                          setIsMenuOpen(false);
                          if (location.pathname === '/') {
                            setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 350);
                          } else {
                            window.location.href = '/#about';
                          }
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 font-mono text-sm"
                      >
                        <User className="w-4 h-4" />
                        <span>About</span>
                      </a>
                      <a 
                        href="/#contact" 
                        onClick={(e) => {
                          e.preventDefault();
                          setIsMenuOpen(false);
                          if (location.pathname === '/') {
                            setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 350);
                          } else {
                            window.location.href = '/#contact';
                          }
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 font-mono text-sm"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Contact</span>
                      </a>
                    </div>
                  </div>

                  <div className="px-6 pt-4">
                    <Link to="/detailed-stats" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider py-3">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        View My Stats
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* breadcrumb context strip */}
      <div className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            <div className="flex items-center gap-1.5 min-w-0">
              <Link to="/" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">home</Link>
              <ChevronRight className="h-2 w-2 flex-shrink-0" aria-hidden />
              <span className="text-primary truncate" aria-current="page">{breadcrumbLabel}</span>
            </div>
            <span className="hidden sm:block tabular-nums flex-shrink-0">scroll: {Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      {/* read progress rail — 1px, no transition */}
      <div className="h-[1px] w-full bg-transparent" aria-hidden>
        <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
};
