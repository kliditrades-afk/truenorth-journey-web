import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, DollarSign, CheckCircle, Star } from "lucide-react";

export const Achievements = () => {
  const certifications = [
    {
      id: 1,
      title: "FTMO Prop Trading Challenge",
      type: "Passing Certificate",
      date: "2023",
      status: "Passed",
      icon: <Trophy className="w-6 h-6" />,
      description: "Successfully passed the evaluation process",
      amount: "$100,000"
    },
    {
      id: 2,
      title: "MyForexFunds Challenge",
      type: "Passing Certificate", 
      date: "2023",
      status: "Passed",
      icon: <CheckCircle className="w-6 h-6" />,
      description: "Completed trading evaluation successfully",
      amount: "$50,000"
    },
    {
      id: 3,
      title: "FTMO Payout #1",
      type: "Payout Certificate",
      date: "Q1 2024",
      status: "Received",
      icon: <DollarSign className="w-6 h-6" />,
      description: "First successful profit withdrawal",
      amount: "$8,500"
    },
    {
      id: 4,
      title: "FTMO Payout #2", 
      type: "Payout Certificate",
      date: "Q2 2024",
      status: "Received",
      icon: <DollarSign className="w-6 h-6" />,
      description: "Consistent profit generation",
      amount: "$12,300"
    },
    {
      id: 5,
      title: "The5ers Instant Funding",
      type: "Passing Certificate",
      date: "2024",
      status: "Passed", 
      icon: <Star className="w-6 h-6" />,
      description: "Qualified for instant funding program",
      amount: "$80,000"
    },
    {
      id: 6,
      title: "MyForexFunds Payout",
      type: "Payout Certificate",
      date: "Q3 2024", 
      status: "Received",
      icon: <DollarSign className="w-6 h-6" />,
      description: "Successful profit extraction",
      amount: "$6,750"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Passed":
        return "bg-success text-success-foreground";
      case "Received":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "Payout Certificate" ? 
      <DollarSign className="w-4 h-4" /> : 
      <Award className="w-4 h-4" />;
  };

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Certifications & Achievements</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Proven Track Record
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Official certifications and payout records from leading prop trading firms, 
            demonstrating consistent profitability and risk management excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card 
              key={cert.id} 
              className="group relative bg-gradient-to-br from-card to-card/50 border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-purple overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <CardHeader className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <Badge className={`${getStatusColor(cert.status)} text-xs font-medium`}>
                    {cert.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {cert.title}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {getTypeIcon(cert.type)}
                  <span>{cert.type}</span>
                  <span>•</span>
                  <span>{cert.date}</span>
                </div>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{cert.amount}</span>
                  <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">6</div>
            <div className="text-sm text-muted-foreground">Total Certifications</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-success/10 to-success/5 border border-success/20">
            <div className="text-3xl font-bold text-success mb-2">$27.5K+</div>
            <div className="text-sm text-muted-foreground">Total Payouts</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
            <div className="text-3xl font-bold text-foreground mb-2">$330K</div>
            <div className="text-sm text-muted-foreground">Total Funding</div>
          </div>
        </div>
      </div>
    </section>
  );
};