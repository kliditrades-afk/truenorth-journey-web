import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Twitter,
  Instagram,
  Youtube,
  Send
} from "lucide-react";

export const Contact = () => {
  const socialLinks = [
    {
      icon: Twitter,
      name: "Twitter",
      handle: "@truenorthtradr",
      url: "https://x.com/truenorthtradr?t=j9GyVpQcu-SBGVgqxOuBgQ&s=09",
      color: "text-primary"
    },
    {
      icon: Instagram,
      name: "Instagram",
      handle: "truenorthtradr",
      url: "https://www.instagram.com/truenorthtradr?igsh=MWR4Z2E2Z3FveGoyNg==",
      color: "text-primary"
    },
    {
      icon: Youtube,
      name: "YouTube",
      handle: "@truenorthtradr",
      url: "https://youtube.com/@truenorthtradr?si=hhXUJ3TRZA0eMu0e",
      color: "text-destructive"
    },
    {
      icon: Send,
      name: "Telegram",
      handle: "Join Channel",
      url: "https://t.me/+jf3zbhPGAhBmOTA0",
      color: "text-primary"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Connect</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Follow My <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with my trading insights and market analysis through social media.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  className="flex flex-col items-center space-y-2 p-6 h-auto hover:bg-muted/80 transition-all duration-300"
                  onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer,nofollow')}
                >
                  <Icon className={`w-8 h-8 ${social.color}`} />
                  <div className="text-center">
                    <div className="font-semibold">{social.name}</div>
                    <div className="text-sm text-muted-foreground">{social.handle}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};