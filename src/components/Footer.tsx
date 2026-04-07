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
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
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
    { icon: Twitter, href: "https://x.com/truenorthtradr?t=j9GyVpQcu-SBGVgqxOuBgQ&s=09", label: "X" },
    { icon: Instagram, href: "https://www.instagram.com/truenorthtradr?igsh=MWR4Z2E2Z3FveGoyNg==", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/@truenorthtradr?si=hhXUJ3TRZA0eMu0e", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-background border-t border-border overflow-hidden">
      <div className="container mx-auto px-6 py-16 relative pr-40 lg:pr-80">
        {/* Tagline */}
        <div className="mb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground tracking-tight">
            FROM <span className="text-primary">PROP TO PROFIT</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border mb-16">
          <div className="p-6 border-b md:border-b-0 md:border-r border-border">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Local Time</p>
            <p className="font-mono text-lg text-foreground">{formatTime(currentTime)}</p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              {Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ")}
            </p>
          </div>
          <div className="p-6 border-b md:border-b-0 md:border-r border-border">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Market Session</p>
            <p className="font-mono text-sm text-primary">
              {(() => {
                const hour = currentTime.getUTCHours();
                if (hour >= 0 && hour < 8) return "ASIAN SESSION";
                if (hour >= 8 && hour < 13) return "LONDON SESSION";
                if (hour >= 13 && hour < 21) return "NEW YORK SESSION";
                return "PACIFIC SESSION";
              })()}
            </p>
          </div>
          <div className="p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Philosophy</p>
            <p className="font-mono text-sm text-primary">TRADE YOUR EDGE</p>
            <p className="font-mono text-xs text-muted-foreground mt-1">CONSISTENCY OVER PERFECTION</p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          <div className="mb-6 md:mb-0">
            <span className="font-display font-bold text-lg tracking-tighter lowercase text-foreground">truenorthtradr</span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-6 mb-6 md:mb-0">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer nofollow" className="text-muted-foreground" aria-label={social.label}>
                <social.icon className="w-4 h-4" />
              </a>
            ))}
            <button onClick={scrollToTop} className="ml-4 p-2 border border-border text-muted-foreground" aria-label="Back to top">
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 space-y-2">
          <p className="font-mono text-[10px] text-muted-foreground/50">
            Copyright © 2025–2026 truenorthtradr. The performance museum.
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/30 max-w-2xl mx-auto">
            truenorthtradr is a personal achievement portfolio. It is not a proprietary trading firm, brokerage, or financial service provider. We are not affiliated with truenorthtrader.com.
          </p>
        </div>
      </div>

      {/* Floating Logo */}
      <div className="absolute right-0 lg:right-4 top-1/4 -translate-y-1/2 flex items-center justify-center opacity-60">
        <img src={tntLogo} alt="truenorthtradr logo" className="w-72 lg:w-[28rem] h-auto" />
      </div>
    </footer>
  );
};
