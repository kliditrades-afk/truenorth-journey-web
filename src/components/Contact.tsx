import { Button } from "@/components/ui/button";
import { Twitter, Instagram, Youtube } from "lucide-react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

export const Contact = () => {
  const headerAnimation = useScrollAnimation({ delay: 0 });
  const { elementRef: socialRef, visibleItems: visibleSocial } = useStaggeredAnimation(3, 0);

  const socialLinks = [
    { icon: Twitter, name: "X", handle: "@truenorthtradr", url: "https://x.com/truenorthtradr?t=j9GyVpQcu-SBGVgqxOuBgQ&s=09" },
    { icon: Instagram, name: "Instagram", handle: "@truenorthtradr", url: "https://www.instagram.com/truenorthtradr?igsh=MWR4Z2E2Z3FveGoyNg==" },
    { icon: Youtube, name: "YouTube", handle: "@truenorthtradr", url: "https://youtube.com/@truenorthtradr?si=hhXUJ3TRZA0eMu0e" },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div ref={headerAnimation.elementRef} className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Connect</span>
          <h2 className="text-foreground mt-2 mb-4">
            Follow My <span className="metallic-accent">Journey</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary mb-4" />
          <p className="text-sm text-muted-foreground max-w-xl">
            Stay updated with my trading insights and market analysis through social media.
          </p>
        </div>

        <div ref={socialRef} className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border max-w-2xl">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <button
                key={index}
                className={`p-6 text-left bg-card ${index < 2 ? 'border-b md:border-b-0 md:border-r border-border' : ''}`}
                onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer,nofollow')}
              >
                <Icon className="w-6 h-6 text-primary mb-3" />
                <div className="font-mono text-sm font-bold text-foreground">{social.name}</div>
                <div className="font-mono text-xs text-muted-foreground">{social.handle}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
