import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Target, DollarSign, Calendar, BarChart3 } from "lucide-react";

export const TradingPerformance = () => {
  const performanceData = [
    {
      title: "Total Return",
      value: "+127.3%",
      change: "+12.5%",
      isPositive: true,
      icon: TrendingUp,
      description: "Year-to-date performance"
    },
    {
      title: "Win Rate",
      value: "73.2%",
      change: "+2.1%",
      isPositive: true,
      icon: Target,
      description: "Successful trades ratio"
    },
    {
      title: "Profit Factor",
      value: "2.41",
      change: "+0.15",
      isPositive: true,
      icon: BarChart3,
      description: "Risk-adjusted returns"
    },
    {
      title: "Max Drawdown",
      value: "-8.7%",
      change: "-1.2%",
      isPositive: false,
      icon: TrendingDown,
      description: "Largest portfolio decline"
    },
    {
      title: "Sharpe Ratio",
      value: "1.89",
      change: "+0.23",
      isPositive: true,
      icon: DollarSign,
      description: "Risk-adjusted performance"
    },
    {
      title: "Trading Days",
      value: "247",
      change: "+12",
      isPositive: true,
      icon: Calendar,
      description: "Active trading sessions"
    }
  ];

  const recentTrades = [
    { symbol: "AAPL", action: "BUY", price: "$185.92", pnl: "+$1,247", date: "2024-01-15" },
    { symbol: "TSLA", action: "SELL", price: "$238.45", pnl: "+$2,156", date: "2024-01-14" },
    { symbol: "MSFT", action: "BUY", price: "$384.30", pnl: "+$894", date: "2024-01-13" },
    { symbol: "NVDA", action: "SELL", price: "$478.12", pnl: "+$3,421", date: "2024-01-12" },
    { symbol: "GOOGL", action: "BUY", price: "$142.87", pnl: "+$1,678", date: "2024-01-11" }
  ];

  return (
    <section id="performance" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Performance Dashboard</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Performance</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into trading performance, risk metrics, and portfolio analytics
          </p>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {performanceData.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-foreground">{metric.title}</CardTitle>
                    <Icon className={`w-5 h-5 ${metric.isPositive ? 'text-success' : 'text-destructive'}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                      <Badge variant={metric.isPositive ? "default" : "destructive"} className="text-xs">
                        {metric.change}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Trades */}
        <Card className="bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Recent Trades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTrades.map((trade, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/80 transition-colors">
                  <div className="flex items-center space-x-4">
                    <Badge variant={trade.action === "BUY" ? "default" : "secondary"} className="font-medium">
                      {trade.action}
                    </Badge>
                    <span className="font-semibold text-foreground">{trade.symbol}</span>
                    <span className="text-muted-foreground">{trade.price}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-success font-semibold">{trade.pnl}</span>
                    <span className="text-sm text-muted-foreground">{trade.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};