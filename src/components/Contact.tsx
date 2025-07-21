import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  MessageCircle, 
  Phone, 
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Send,
  Clock,
  Shield
} from "lucide-react";

export const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "contact@truenorthtrader.com",
      description: "Professional inquiries and collaborations"
    },
    {
      icon: MessageCircle,
      title: "Trading Insights",
      content: "Weekly Market Analysis",
      description: "Subscribe to my trading newsletter"
    },
    {
      icon: Phone,
      title: "Consultation",
      content: "Available by appointment",
      description: "1-on-1 trading mentorship sessions"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Global Markets",
      description: "Trading worldwide financial markets"
    }
  ];

  const socialLinks = [
    {
      icon: Twitter,
      name: "Twitter",
      handle: "@truenorthtrader",
      color: "text-blue-500"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      handle: "truenorthtrader",
      color: "text-blue-600"
    },
    {
      icon: Github,
      name: "GitHub",
      handle: "truenorthtrader",
      color: "text-gray-600"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Get In Touch</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Let's <span className="bg-gradient-primary bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Interested in trading insights, collaboration opportunities, or professional consultation? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{item.title}</h4>
                          <p className="text-foreground font-medium">{item.content}</p>
                          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-foreground">Follow My Journey</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="flex items-center space-x-2 hover:bg-muted/80"
                      onClick={() => {
                        const urls = {
                          Twitter: 'https://twitter.com/truenorthtrader',
                          LinkedIn: 'https://linkedin.com/in/truenorthtrader',
                          GitHub: 'https://github.com/truenorthtrader'
                        };
                        window.open(urls[social.name as keyof typeof urls], '_blank');
                      }}
                    >
                      <Icon className={`w-4 h-4 ${social.color}`} />
                      <span>{social.name}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const email = formData.get('email');
                  const subject = formData.get('subject');
                  const message = formData.get('message');
                  const name = formData.get('name');
                  
                  // Create mailto link
                  const mailtoLink = `mailto:contact@truenorthtrader.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                  window.location.href = mailtoLink;
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Name
                      </label>
                      <Input name="name" required placeholder="Your full name" className="bg-background border-border" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input name="email" type="email" required placeholder="your@email.com" className="bg-background border-border" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input name="subject" required placeholder="What's this about?" className="bg-background border-border" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea 
                      name="message"
                      required
                      placeholder="Tell me about your trading goals, questions, or collaboration ideas..." 
                      className="bg-background border-border min-h-[120px]" 
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Send Message
                    <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <h4 className="font-semibold text-foreground">Response Time</h4>
                      <p className="text-sm text-muted-foreground">Usually within 24 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-success" />
                    <div>
                      <h4 className="font-semibold text-foreground">Privacy</h4>
                      <p className="text-sm text-muted-foreground">Your information is secure</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};