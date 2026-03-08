import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, TrendingUp, Award, Target, User, Mail, LineChart, Tag, Building2, AlertTriangle, ChevronDown, BarChart3, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

interface DropdownItem {
  name: string;
  href: string;
  icon: React.ElementType;
  description?: string;
}

interface NavGroup {
  label: string;
  items: DropdownItem[];
}

const NavDropdown = ({ 
  label, 
  items, 
  isActive 
}: { 
  label: string; 
  items: DropdownItem[]; 
  isActive: (href: string) => boolean;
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
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          hasActiveItem 
            ? 'text-primary bg-primary/10' 
            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
        }`}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Panel */}
      <div 
        className={`absolute top-full left-0 pt-2 z-50 transition-all duration-200 ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="bg-popover border border-border rounded-xl shadow-lg p-2 min-w-[200px]">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            const isExternal = item.href.includes('#');
            
            const className = `flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-colors ${
              active 
                ? 'bg-primary/10 text-primary' 
                : 'text-foreground hover:bg-muted/80'
            }`;

            const content = (
              <>
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-medium">{item.name}</span>
              </>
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
          })}
        </div>
      </div>
    </div>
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
        { name: "Performance", href: "/#detailed-statistics", icon: TrendingUp },
        { name: "Detailed Stats", href: "/detailed-stats", icon: BarChart3 },
        { name: "Platforms", href: "/trading-platforms", icon: LineChart },
      ]
    },
    {
      label: "Prop Firms",
      items: [
        { name: "Experience", href: "/prop-experience", icon: Building2 },
        { name: "Bad Rules", href: "/bad-prop-rules", icon: AlertTriangle },
        { name: "Achievements", href: "/#achievements", icon: Award },
      ]
    },
    {
      label: "Resources",
      items: [
        { name: "Discounts", href: "/discounts", icon: Tag },
        { name: "Skills", href: "/#skills", icon: Target },
      ]
    }
  ];

  const singleItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/#about", icon: User },
    { name: "Contact", href: "/#contact", icon: Mail },
  ];

  // Mobile menu items - flatten all for mobile
  const allMobileItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Performance", href: "/#detailed-statistics", icon: TrendingUp },
    { name: "Detailed Stats", href: "/detailed-stats", icon: BarChart3 },
    { name: "Achievements", href: "/#achievements", icon: Award },
    { name: "Platforms", href: "/trading-platforms", icon: LineChart },
    { name: "Prop Experience", href: "/prop-experience", icon: Building2 },
    { name: "Bad Prop Rules", href: "/bad-prop-rules", icon: AlertTriangle },
    { name: "Discounts", href: "/discounts", icon: Tag },
    { name: "Skills", href: "/#skills", icon: Target },
    { name: "About", href: "/#about", icon: User },
    { name: "Contact", href: "/#contact", icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-primary/10 shadow-glow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl lg:text-2xl font-black tracking-tight bg-gradient-primary bg-clip-text text-transparent dark:bg-none dark:text-[#0400CD]">
              truenorthtradr
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Home link */}
            <Link
              to="/"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </Link>

            {/* Dropdowns */}
            {navGroups.map((group) => (
              <NavDropdown 
                key={group.label} 
                label={group.label} 
                items={group.items} 
                isActive={isActive}
              />
            ))}

            {/* About & Contact */}
            <a
              href="/#about"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/#about') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              About
            </a>
            <a
              href="/#contact"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/#contact') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              Contact
            </a>

            <div className="ml-2 pl-2 border-l border-border flex items-center gap-2">
              <ThemeToggle />
              <Link to="/detailed-stats">
                <Button size="sm" className="bg-primary hover:bg-primary/85 text-primary-foreground font-bold px-4 py-2 rounded-lg text-sm">
                  <BarChart3 className="w-4 h-4 mr-1.5" />
                  View My Stats
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-1.5">
            {/* TNT ASSIST — mobile nav trigger */}
            <button
              onClick={() => window.dispatchEvent(new Event('tnt-assist-open'))}
              className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary/25 bg-primary/5 hover:bg-primary/10 transition-all duration-300 group"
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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-primary/10"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu - No animations for speed */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="py-3 max-h-[70vh] overflow-y-auto">
              {allMobileItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                const isExternal = item.href.includes('#');
                
                const className = `flex items-center gap-3 px-4 py-3 ${
                  active 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-foreground'
                }`;

                const content = (
                  <>
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </>
                );

                return isExternal ? (
                  <a 
                    key={item.name} 
                    href={item.href} 
                    className={className}
                    onClick={() => setIsMenuOpen(false)}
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
        )}
      </div>
    </nav>
  );
};
