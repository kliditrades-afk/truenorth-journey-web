import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, TrendingUp, Award, Target, User, Mail, LineChart, Tag, Building2, AlertTriangle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.hash === path;
  };

  const menuItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Performance", href: "/#detailed-statistics", icon: TrendingUp },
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
        <div className="flex items-center justify-between h-20">
          {/* Enhanced Logo with Gradient */}
          <Link to="/" className="flex items-center group mr-8">
            <div className="relative">
              <span className="text-2xl lg:text-3xl font-black tracking-tight bg-gradient-primary bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                truenorthtradr
              </span>
              <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </Link>

          {/* Desktop Menu with Icons */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return item.href.startsWith('/') && !item.href.includes('#') ? (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group relative px-2 xl:px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
                    active 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-medium text-xs xl:text-sm whitespace-nowrap">{item.name}</span>
                  {active && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-primary opacity-5"></div>
                  )}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`group relative px-2 xl:px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
                    active 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-medium text-xs xl:text-sm whitespace-nowrap">{item.name}</span>
                  {active && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-primary opacity-5"></div>
                  )}
                </a>
              );
            })}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative p-2 hover:bg-primary/10"
            >
              <div className="relative w-6 h-6">
                <Menu 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`} 
                />
                <X 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`} 
                />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Menu - Enhanced with Scroll */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-[70vh] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2 border-t border-primary/10 max-h-[calc(70vh-2rem)] overflow-y-auto scrollbar-thin relative">
            {/* Scroll indicator gradient at bottom */}
            <div className="pointer-events-none sticky bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background/90 to-transparent -mt-8 z-10"></div>
            <div className="flex items-center justify-between px-4 py-2 mb-2">
              <span className="text-sm font-medium text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return item.href.startsWith('/') && !item.href.includes('#') ? (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    active 
                      ? 'bg-primary/10 text-primary shadow-subtle' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  )}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    active 
                      ? 'bg-primary/10 text-primary shadow-subtle' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                  {active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};