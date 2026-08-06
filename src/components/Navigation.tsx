import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Home, TrendingUp, Award, Target, User, Mail, LineChart, Tag, Building2, AlertTriangle, ChevronDown, BarChart3, Wrench, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CommandPalette, useCommandPalette } from "./CommandPalette";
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

const MegaMenu = ({ 
  label, 
  items, 
  isActive,
  graphic,
  schematic,
  meta,
}: { 
  label: string;
  items: DropdownItem[]; 
  isActive: (href: string) => boolean;
  graphic?: string;
  schematic?: string;
  meta?: { label: string; value: string }[];
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const hasActiveItem = items.some(item => isActive(item.href));

  return (
    <div 
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-wider ${
          hasActiveItem ? 'text-primary' : 'text-muted-foreground'
        }`}
      >
        {label}
        <ChevronDown className={`w-3 h-3 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 pt-1 z-50">
          <div className="bg-card border border-border w-[560px]">
            <div className="px-3 py-1.5 border-b border-border font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground flex items-center justify-between gap-4">
              <span>
                // {label.toLowerCase().replace(/\s+/g, "_")} &nbsp;[{String(items.length).padStart(2, "0")}]
              </span>
              <span className="flex items-center gap-1.5 text-primary">
                <span className="w-1 h-1 bg-primary" aria-hidden />
                index_loaded
              </span>
            </div>
            <div className="grid grid-cols-[1fr_220px]">
              <div className="border-r border-border">
            {items.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const isExternal = item.href.includes('#');
              
              const className = `flex items-start gap-2.5 px-3 py-2.5 text-xs font-mono w-full text-left border-b border-border/50 last:border-b-0 ${
                active ? 'text-primary bg-primary/5' : 'text-foreground'
              }`;

              const content = (
                <>
                  <span className="tabular-nums text-[10px] text-muted-foreground pt-[2px] w-5 flex-shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Icon className="w-3.5 h-3.5 flex-shrink-0 mt-[1px]" />
                  <span className="min-w-0">
                    <span className="block uppercase tracking-wider">{item.name}</span>
                    {item.description && (
                      <span className="block text-[10px] text-muted-foreground">// {item.description}</span>
                    )}
                  </span>
                  {active && <span className="ml-auto w-1 h-1 bg-primary flex-shrink-0 mt-1.5" aria-hidden />}
                </>
              );

              return isExternal ? (
                <a key={item.name} href={item.href} className={className}>{content}</a>
              ) : (
                <Link key={item.name} to={item.href} className={className}>{content}</Link>
              );
            })}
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
                  {(meta ?? []).map((m) => (
                    <div key={m.label} className="flex items-baseline justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.15em]">
                      <span className="text-muted-foreground">{m.label}</span>
                      <span className="tabular-nums text-foreground">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground flex items-center justify-between">
              <span>enter: open &nbsp;│&nbsp; esc: dismiss</span>
              <span className="text-foreground">ctrl+k for all routes</span>
            </div>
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
  const className = `px-3 py-2 font-mono text-xs uppercase tracking-wider ${
    isActive ? 'text-primary' : 'text-muted-foreground'
  }`;

  const inner = (
    <span className="relative inline-flex flex-col items-center">
      <span>{children}</span>
      <span
        className={`mt-1 h-[1px] w-full ${isActive ? 'bg-primary' : 'bg-transparent'}`}
        aria-hidden
      />
    </span>
  );

  return isExternal ? (
    <a href={href} className={className} aria-current={isActive ? 'page' : undefined}>{inner}</a>
  ) : (
    <Link to={href} className={className} aria-current={isActive ? 'page' : undefined}>{inner}</Link>
  );
};

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { open: paletteOpen, setOpen: setPaletteOpen } = useCommandPalette();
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
        { name: "Platforms", href: "/trading-platforms", icon: LineChart, description: "Trading software" },
        { name: "Resources & Tools", href: "/resources-and-tools", icon: Wrench, description: "Study docs, order flow, mentors" },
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

  return (
    <nav className="fixed top-[22px] left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[56px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 min-w-0">
            <span className="font-display text-base sm:text-lg font-black tracking-tighter text-foreground lowercase whitespace-nowrap">
              truenorthtradr
            </span>
            <span className="hidden sm:inline border border-border px-1.5 py-[1px] font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              v3.0
            </span>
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

            <NavLink href="/#about" isActive={isActive('/#about')} isExternal>About</NavLink>
            <NavLink href="/#contact" isActive={isActive('/#contact')} isExternal>Contact</NavLink>

            <div className="ml-4 pl-4 border-l border-border flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="flex items-center gap-2 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                style={{ borderRadius: 0 }}
              >
                <Search className="w-3 h-3" />
                <span>jump to</span>
                <span className="border border-border px-1 text-[9px] text-foreground">CTRL K</span>
              </button>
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
          <div className="lg:hidden flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center h-9 w-9 border border-border bg-background"
              style={{ borderRadius: 0 }}
            >
              <Search className="w-4 h-4 text-muted-foreground" />
            </button>
            <button
              onClick={() => window.dispatchEvent(new Event('tnt-assist-open'))}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-2 border border-[#0400cd] bg-background"
              aria-label="Open TNT Assist terminal"
              style={{ borderRadius: 0 }}
            >
              <img src={tntAssistIcon} alt="" className="h-4 w-4 object-cover" />
              <span
                className="text-[9px] font-bold uppercase tracking-[0.06em] text-[#0400cd] dark:text-[#4d6fff] leading-none whitespace-nowrap"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                [ tnt ]
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            </button>

            <ThemeToggle />
            
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="w-5 h-5" />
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
                
                <div className="flex-1 py-4 overflow-y-auto overscroll-contain">
                  <div className="px-4 mb-2">
                    <Link 
                      to="/" 
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 font-mono text-sm ${
                        isActive('/') ? 'text-primary' : ''
                      }`}
                    >
                      <Home className="w-5 h-5" />
                      <span className="font-semibold">Home</span>
                    </Link>
                  </div>

                  {navGroups.map((group) => (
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

      {/* read progress rail — 1px, no transition */}
      <div className="h-[1px] w-full bg-transparent" aria-hidden>
        <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
};
