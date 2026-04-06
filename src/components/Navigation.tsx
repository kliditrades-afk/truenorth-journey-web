import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Home, TrendingUp, Award, Target, User, Mail, LineChart, Tag, Building2, AlertTriangle, ChevronDown, BarChart3, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface DropdownItem {
  name: string;
  href: string;
  icon: React.ElementType;
  description?: string;
}

interface NavGroup {
  label: string;
  items: DropdownItem[];
  featuredContent?: {
    title: string;
    description: string;
    href: string;
    image: string;
    badge: string;
    external?: boolean;
  };
}

// Unified Mega Menu Component
const MegaMenu = ({ 
  label, 
  items, 
  isActive,
  featuredContent
}: { 
  label: string;
  items: DropdownItem[]; 
  isActive: (href: string) => boolean;
  featuredContent?: NavGroup['featuredContent'];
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

  const renderItem = (item: DropdownItem, index: number) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const isExternal = item.href.includes('#');
    
    const className = `group flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-all duration-200 ${
      active 
        ? 'bg-primary/10 text-primary' 
        : 'text-foreground hover:bg-muted/40'
    }`;

    const content = (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.03 + index * 0.02 }}
        className="flex items-center gap-3 w-full"
      >
        <div className={`p-1.5 rounded-md transition-colors metallic-surface ${active ? 'bg-primary/20' : 'bg-muted/40 group-hover:bg-primary/10'}`}>
          <Icon className={`w-4 h-4 flex-shrink-0 ${active ? '' : 'metallic-icon'}`} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium">{item.name}</span>
          {item.description && (
            <span className="text-[11px] text-muted-foreground">{item.description}</span>
          )}
        </div>
      </motion.div>
    );

    return isExternal ? (
      <a key={item.name} href={item.href} className={className}>
        {content}
      </a>
    ) : (
      <Link key={item.name} to={item.href} className={className}>
        {content}
      </Link>
    );
  };

  return (
    <div 
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          hasActiveItem 
            ? 'text-primary' 
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {hasActiveItem && (
          <motion.div
            layoutId="nav-pill"
            className="absolute inset-0 bg-primary/10 rounded-full"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-1.5">
          {hasActiveItem && (
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          )}
          {label}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </span>
      </button>

      {/* Mega Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50"
          >
            <div className={`bg-popover/90 backdrop-blur-xl border border-border/30 rounded-xl shadow-elegant ${featuredContent ? 'w-[380px]' : 'w-[320px]'}`}>
              {/* Header */}
              <div className="px-4 py-2 border-b border-border/20 bg-gradient-to-r from-muted/50 to-transparent">
                <span className="text-[10px] font-semibold uppercase tracking-wider metallic-accent">{label}</span>
              </div>
              
              <div className="p-2.5">
                {featuredContent ? (
                  // Layout with featured card
                  <div className="flex gap-3">
                    {/* Featured Card */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.03 }}
                      className="w-[130px] flex-shrink-0"
                    >
                      {featuredContent.external ? (
                        <a 
                          href={featuredContent.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block rounded-lg overflow-hidden border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
                        >
                          <div className="relative h-[70px] overflow-hidden bg-muted/20">
                            <img 
                              src={featuredContent.image} 
                              alt={featuredContent.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                            <span className="absolute bottom-1 left-1.5 text-[9px] font-bold uppercase tracking-wide metallic-accent">{featuredContent.badge}</span>
                          </div>
                          <div className="p-2 bg-muted/10">
                            <h4 className="font-semibold text-[11px] text-foreground group-hover:text-primary transition-colors">{featuredContent.title}</h4>
                            <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">{featuredContent.description}</p>
                          </div>
                        </a>
                      ) : (
                        <Link 
                          to={featuredContent.href}
                          className="group block rounded-lg overflow-hidden border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
                        >
                          <div className="relative h-[70px] overflow-hidden bg-muted/20">
                            <img 
                              src={featuredContent.image} 
                              alt={featuredContent.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                            <span className="absolute bottom-1 left-1.5 text-[9px] font-bold uppercase tracking-wide metallic-accent">{featuredContent.badge}</span>
                          </div>
                          <div className="p-2 bg-muted/10">
                            <h4 className="font-semibold text-[11px] text-foreground group-hover:text-primary transition-colors">{featuredContent.title}</h4>
                            <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">{featuredContent.description}</p>
                          </div>
                        </Link>
                      )}
                    </motion.div>

                    {/* Items List */}
                    <div className="flex-1 flex flex-col gap-0.5">
                      {items.map((item, index) => renderItem(item, index))}
                    </div>
                  </div>
                ) : (
                  // Two-column grid layout
                  <div className="grid grid-cols-2 gap-0.5">
                    {items.map((item, index) => renderItem(item, index))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Desktop nav link with animated indicator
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
  const className = `relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
    isActive 
      ? 'text-primary' 
      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
  }`;

  const content = (
    <>
      {isActive && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 bg-primary/10 rounded-full"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </>
  );

  return isExternal ? (
    <a href={href} className={className}>{content}</a>
  ) : (
    <Link to={href} className={className}>{content}</Link>
  );
};

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    if (path.includes('#')) return location.hash === path.split('/')[1];
    return location.pathname === path;
  };

  const navGroups: NavGroup[] = [
    {
      label: "Trading",
      items: [
        { name: "Performance", href: "/#detailed-statistics", icon: TrendingUp, description: "Track metrics" },
        { name: "Detailed Stats", href: "/detailed-stats", icon: BarChart3, description: "In-depth analytics" },
        { name: "Skills", href: "/#skills", icon: Target, description: "Trading skillset" },
      ],
      featuredContent: {
        title: "View My Stats",
        description: "Full trading performance breakdown",
        href: "/detailed-stats",
        image: "/lovable-uploads/tnt-logo-featured.jpeg",
        badge: "Analytics"
      }
    },
    {
      label: "Prop Firms",
      items: [
        { name: "Experience", href: "/prop-experience", icon: Building2, description: "Reviews & insights" },
        { name: "Bad Rules", href: "/bad-prop-rules", icon: AlertTriangle, description: "Rules to avoid" },
        { name: "Achievements", href: "/more-achievements", icon: Award, description: "Milestones" },
      ],
      featuredContent: {
        title: "Brutally Honest",
        description: "My real prop firm experiences",
        href: "/prop-experience",
        image: "/lovable-uploads/prop-firms-featured.jpeg",
        badge: "Reviews"
      }
    },
    {
      label: "Resources",
      items: [
        { name: "Discounts", href: "/discounts", icon: Tag, description: "Promo codes" },
        { name: "Platforms", href: "/trading-platforms", icon: LineChart, description: "Trading software" },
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
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism nav-glow-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          {/* Logo with metallic shimmer effect */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl lg:text-2xl font-black tracking-tight metallic-accent relative overflow-hidden">
              truenorthtradr
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-0.5">
            {/* Home link */}
            <NavLink href="/" isActive={isActive('/')}>
              <Home className="w-4 h-4" />
              Home
            </NavLink>

            {/* Mega Menu Dropdowns */}
            {navGroups.map((group) => (
              <MegaMenu 
                key={group.label} 
                label={group.label} 
                items={group.items} 
                isActive={isActive}
                featuredContent={group.featuredContent}
              />
            ))}

            {/* About & Contact */}
            <NavLink href="/#about" isActive={isActive('/#about')} isExternal>
              About
            </NavLink>
            <NavLink href="/#contact" isActive={isActive('/#contact')} isExternal>
              Contact
            </NavLink>

            <div className="ml-3 pl-3 border-l border-border/50 flex items-center gap-3">
              <ThemeToggle />
              <Link to="/detailed-stats">
                <Button 
                  size="sm" 
                  className="relative bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-bold px-5 py-2.5 rounded-full text-sm shadow-glow hover:shadow-intense transition-all duration-300 btn-glow group overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    View My Stats
                  </span>
                  {/* Metallic shimmer animation - continuous subtle effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 animate-[shimmer_3s_ease-in-out_infinite]" />
                  {/* Additional hover shimmer */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-1.5">
            {/* TNT ASSIST — mobile nav trigger */}
            <button
              onClick={() => window.dispatchEvent(new Event('tnt-assist-open'))}
              className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-primary/25 bg-primary/5 hover:bg-primary/10 transition-all duration-300 group"
              aria-label="Open TNT Assist"
            >
              <div className="relative">
                <Zap className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="text-xs font-bold tracking-wide text-primary">
                AI
              </span>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
            </button>

            <ThemeToggle />
            
            {/* Sheet-based mobile menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2 hover:bg-primary/10 rounded-full"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm p-0 bg-background shadow-lg">
                <SheetHeader className="p-6 pb-4 border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent">
                  <SheetTitle className="text-xl font-black bg-gradient-primary bg-clip-text text-transparent dark:bg-none dark:text-[#0400CD]">
                    truenorthtradr
                  </SheetTitle>
                </SheetHeader>
                
                <div className="py-4 overflow-y-auto max-h-[calc(100vh-120px)]">
                  {/* Home */}
                  <div className="px-4 mb-2">
                    <Link 
                      to="/" 
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        isActive('/') ? 'bg-primary/10 text-primary' : 'hover:bg-muted/60'
                      }`}
                    >
                      <Home className="w-5 h-5" />
                      <span className="font-semibold">Home</span>
                    </Link>
                  </div>

                  {/* Grouped sections */}
                  {navGroups.map((group) => (
                    <div key={group.label} className="px-4 py-3">
                      <div className="px-4 pb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {group.label}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = isActive(item.href);
                          const isHashLink = item.href.includes('#');
                          
                          const className = `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                            active ? 'bg-primary/10 text-primary' : 'hover:bg-muted/60'
                          }`;

                          const handleHashClick = (e: React.MouseEvent) => {
                            e.preventDefault();
                            setIsMenuOpen(false);
                            const hash = item.href.split('#')[1];
                            const basePath = item.href.split('#')[0] || '/';
                            
                            // If we're already on the right page, scroll after sheet closes
                            if (location.pathname === basePath || (basePath === '/' && location.pathname === '/')) {
                              setTimeout(() => {
                                const el = document.getElementById(hash);
                                if (el) {
                                  el.scrollIntoView({ behavior: 'smooth' });
                                }
                              }, 350);
                            } else {
                              // Navigate to page then scroll
                              window.location.href = item.href;
                            }
                          };

                          const content = (
                            <>
                              <Icon className="w-5 h-5" />
                              <div className="flex flex-col">
                                <span className="font-semibold">{item.name}</span>
                                {item.description && (
                                  <span className="text-xs text-muted-foreground">{item.description}</span>
                                )}
                              </div>
                            </>
                          );

                          return isHashLink ? (
                            <a 
                              key={item.name} 
                              href={item.href} 
                              className={className}
                              onClick={handleHashClick}
                            >
                              {content}
                            </a>
                          ) : (
                            <Link 
                              key={item.name} 
                              to={item.href} 
                              className={className}
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {content}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* About & Contact */}
                  <div className="px-4 py-3 border-t border-border/30">
                    <div className="px-4 pb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Info
                      </span>
                    </div>
                    <div className="space-y-1">
                      <a 
                        href="/#about" 
                        onClick={(e) => {
                          e.preventDefault();
                          setIsMenuOpen(false);
                          const basePath = '/';
                          if (location.pathname === basePath) {
                            setTimeout(() => {
                              const el = document.getElementById('about');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }, 350);
                          } else {
                            window.location.href = '/#about';
                          }
                        }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                          isActive('/#about') ? 'bg-primary/10 text-primary' : 'hover:bg-muted/60'
                        }`}
                      >
                        <User className="w-5 h-5" />
                        <span className="font-semibold">About</span>
                      </a>
                      <a 
                        href="/#contact" 
                        onClick={(e) => {
                          e.preventDefault();
                          setIsMenuOpen(false);
                          const basePath = '/';
                          if (location.pathname === basePath) {
                            setTimeout(() => {
                              const el = document.getElementById('contact');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }, 350);
                          } else {
                            window.location.href = '/#contact';
                          }
                        }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                          isActive('/#contact') ? 'bg-primary/10 text-primary' : 'hover:bg-muted/60'
                        }`}
                      >
                        <Mail className="w-5 h-5" />
                        <span className="font-semibold">Contact</span>
                      </a>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="px-6 pt-4">
                    <Link to="/detailed-stats" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-bold py-3 rounded-xl shadow-glow">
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
    </nav>
  );
};