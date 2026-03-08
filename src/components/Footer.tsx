import { useEffect, useState } from "react";
import { Twitter, Instagram, Youtube, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import tntLogo from "@/assets/tnt-logo-blue.png";

export const Footer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const navLinks = [
    { label: "PERFORMANCE", href: "/#detailed-statistics" },
    { label: "ACHIEVEMENTS", href: "/#achievements" },
    { label: "SKILLS", href: "/#skills" },
    { label: "ABOUT", href: "/#about" },
    { label: "CONTACT", href: "/#contact" },
  ];

  const socialLinks = [
    {
      icon: Twitter,
      href: "https://x.com/truenorthtradr?t=j9GyVpQcu-SBGVgqxOuBgQ&s=09",
      label: "X",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/truenorthtradr?igsh=MWR4Z2E2Z3FveGoyNg==",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://youtube.com/@truenorthtradr?si=hhXUJ3TRZA0eMu0e",
      label: "YouTube",
    },
  ];

  return (
    <footer className="relative bg-background dark:bg-[#0a0a0f] border-t border-primary/20 dark:border-[#0400CD]/20 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 dark:from-[#0400CD]/5 via-transparent to-accent/5 dark:to-[#0400CD]/5 pointer-events-none" />
      
      <div className="container mx-auto px-6 py-16 relative pr-40 lg:pr-80">
        {/* Top Section - Tagline */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-white tracking-tight">
            FROM <span className="text-primary dark:text-[#0400CD]">PROP TO PROFIT</span>
          </h2>
        </div>

        {/* Middle Section - Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Local Time */}
          <div>
            <p className="text-xs text-muted-foreground/60 dark:text-gray-500 uppercase tracking-widest mb-2">LOCAL TIME</p>
            <p className="text-xs text-muted-foreground/40 dark:text-gray-600 mb-4">YOUR TIMEZONE</p>
            
            <div className="relative w-20 h-20 mb-4">
              <div className="absolute inset-0 border-2 border-primary/30 dark:border-[#0400CD]/30 rounded-full" />
              <div className="absolute inset-2 border border-primary/20 dark:border-[#0400CD]/20 rounded-full" />
              {/* Clock hands */}
              <div 
                className="absolute top-1/2 left-1/2 w-0.5 h-5 bg-primary dark:bg-[#0400CD] origin-bottom rounded-full"
                style={{ 
                  transform: `translate(-50%, -100%) rotate(${(currentTime.getHours() % 12) * 30 + currentTime.getMinutes() * 0.5}deg)` 
                }}
              />
              <div 
                className="absolute top-1/2 left-1/2 w-0.5 h-7 bg-foreground dark:bg-white origin-bottom rounded-full"
                style={{ 
                  transform: `translate(-50%, -100%) rotate(${currentTime.getMinutes() * 6}deg)` 
                }}
              />
              <div 
                className="absolute top-1/2 left-1/2 w-0.5 h-7 bg-destructive dark:bg-red-500 origin-bottom rounded-full"
                style={{ 
                  transform: `translate(-50%, -100%) rotate(${currentTime.getSeconds() * 6}deg)` 
                }}
              />
              <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary dark:bg-[#0400CD] rounded-full -translate-x-1/2 -translate-y-1/2" />
            </div>
            
            <p className="text-foreground dark:text-white font-mono text-lg">{formatTime(currentTime)}</p>
            <p className="text-xs text-muted-foreground/60 dark:text-gray-500">
              {Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ")}
            </p>
          </div>

          {/* Trading Session */}
          <div>
            <p className="text-xs text-muted-foreground/60 dark:text-gray-500 uppercase tracking-widest mb-2">MARKET SESSION</p>
            <p className="text-xs text-muted-foreground/40 dark:text-gray-600 mb-4">ACTIVE</p>
            <div className="h-0.5 bg-gradient-to-r from-primary dark:from-[#0400CD] to-transparent mb-4 max-w-[200px]" />
            
            <p className="text-primary dark:text-[#0400CD] font-mono text-sm mb-1">
              {(() => {
                const hour = currentTime.getUTCHours();
                if (hour >= 0 && hour < 8) return "ASIAN SESSION";
                if (hour >= 8 && hour < 13) return "LONDON SESSION";
                if (hour >= 13 && hour < 21) return "NEW YORK SESSION";
                return "PACIFIC SESSION";
              })()}
            </p>
            <p className="text-muted-foreground/60 dark:text-gray-500 font-mono text-xs">
              {formatTime(currentTime)} {Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ")}
            </p>
          </div>

          {/* Trading Stats */}
          <div>
            <p className="text-xs text-muted-foreground/60 dark:text-gray-500 uppercase tracking-widest mb-2">TRADING FOCUS</p>
            <p className="text-xs text-muted-foreground/40 dark:text-gray-600 mb-4">PHILOSOPHY</p>
            <div className="h-0.5 bg-gradient-to-r from-primary dark:from-[#0400CD] to-transparent mb-4 max-w-[200px]" />
            
            <p className="text-primary dark:text-[#0400CD] font-mono text-sm mb-1">TRADE YOUR EDGE</p>
            <p className="text-muted-foreground/60 dark:text-gray-500 font-mono text-xs">CONSISTENCY OVER PERFECTION</p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/50 dark:border-gray-800/50">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <span className="text-foreground dark:text-white font-bold text-lg tracking-wider">truenorthtradr</span>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 mb-6 md:mb-0">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-muted-foreground hover:text-primary dark:text-gray-400 dark:hover:text-[#0400CD] transition-colors tracking-widest"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-muted-foreground/60 hover:text-primary dark:text-gray-500 dark:hover:text-[#0400CD] transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
            <button
              onClick={scrollToTop}
              className="ml-4 p-2 border border-border hover:border-primary/50 dark:border-gray-700 dark:hover:border-[#0400CD]/50 rounded-lg text-muted-foreground/60 hover:text-primary dark:text-gray-500 dark:hover:text-[#0400CD] transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="text-center mt-8 space-y-2">
          <p className="text-xs text-muted-foreground/40 dark:text-gray-600">
            Copyright © 2025–2026 truenorthtradr. The performance museum.
          </p>
          <p className="text-xs text-muted-foreground/30 dark:text-gray-700 max-w-2xl mx-auto leading-relaxed">
            truenorthtradr is a personal achievement portfolio. It is not a proprietary trading firm, brokerage, or financial service provider. We are not affiliated with truenorthtrader.com.
          </p>
        </div>
      </div>

      {/* Floating Logo - Right Side - Upper Quadrant */}
      <div className="absolute right-0 lg:right-4 top-1/4 -translate-y-1/2 flex items-center justify-center">
        <img 
          src={tntLogo} 
          alt="truenorthtradr logo" 
          className="w-72 lg:w-[28rem] h-auto opacity-90 drop-shadow-[0_0_30px_hsl(241_100%_50%/0.4)]"
        />
      </div>
    </footer>
  );
};