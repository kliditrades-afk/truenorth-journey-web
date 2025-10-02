import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BarChart3, Target, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Mock time-series data based on statistics
const performanceData = [
  { month: "Jan", winRate: 68, profitFactor: 2.1, expectancy: 1050 },
  { month: "Feb", winRate: 72, profitFactor: 2.3, expectancy: 1150 },
  { month: "Mar", winRate: 65, profitFactor: 2.0, expectancy: 980 },
  { month: "Apr", winRate: 71, profitFactor: 2.2, expectancy: 1120 },
  { month: "May", winRate: 69, profitFactor: 2.1, expectancy: 1080 },
  { month: "Jun", winRate: 73, profitFactor: 2.4, expectancy: 1200 },
  { month: "Jul", winRate: 68, profitFactor: 2.1, expectancy: 1060 },
  { month: "Aug", winRate: 70, profitFactor: 2.2, expectancy: 1100 },
];

const riskRewardData = [
  { rr: "1:1", trades: 8, color: "hsl(var(--chart-1))" },
  { rr: "1:1.5", trades: 15, color: "hsl(var(--chart-2))" },
  { rr: "1:2", trades: 45, color: "hsl(var(--chart-3))" },
  { rr: "1:2.5", trades: 22, color: "hsl(var(--chart-4))" },
  { rr: "1:3+", trades: 10, color: "hsl(var(--chart-5))" },
];

const tradeDistribution = [
  { name: "Wins", value: 70, color: "hsl(var(--success))" },
  { name: "Losses", value: 30, color: "hsl(var(--destructive))" },
];

const monthlyTradesData = [
  { month: "Jan", trades: 12, wins: 8, losses: 4 },
  { month: "Feb", trades: 11, wins: 8, losses: 3 },
  { month: "Mar", trades: 13, wins: 9, losses: 4 },
  { month: "Apr", trades: 10, wins: 7, losses: 3 },
  { month: "May", trades: 12, wins: 8, losses: 4 },
  { month: "Jun", trades: 11, wins: 8, losses: 3 },
  { month: "Jul", trades: 13, wins: 9, losses: 4 },
  { month: "Aug", trades: 12, wins: 9, losses: 3 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-sm border border-border p-3 rounded-lg shadow-lg">
        <p className="font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
            {entry.name === "Win Rate" ? "%" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const TradingVisualizer = () => {
  return (
    <section id="trading-visualizer" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Activity className="w-3 h-3 mr-1" />
            Performance Visualization
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Analytics Dashboard</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Interactive charts and visualizations of key performance metrics over time
          </p>
        </div>

        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="performance">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Performance</span>
            </TabsTrigger>
            <TabsTrigger value="distribution">
              <BarChart3 className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Distribution</span>
            </TabsTrigger>
            <TabsTrigger value="riskReward">
              <Target className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Risk/Reward</span>
            </TabsTrigger>
            <TabsTrigger value="trades">
              <Activity className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Trades</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Win Rate Over Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorWinRate" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" domain={[60, 80]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="winRate"
                        stroke="hsl(var(--primary))"
                        fillOpacity={1}
                        fill="url(#colorWinRate)"
                        name="Win Rate"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Profit Factor Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" domain={[1.5, 2.5]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="profitFactor"
                        stroke="hsl(var(--success))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--success))", r: 5 }}
                        activeDot={{ r: 8 }}
                        name="Profit Factor"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  System Expectancy Evolution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorExpectancy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="expectancy"
                      stroke="hsl(var(--chart-3))"
                      fillOpacity={1}
                      fill="url(#colorExpectancy)"
                      name="Expectancy"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="distribution">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle>Win/Loss Distribution</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={tradeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {tradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle>Trade Outcome Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Wins</p>
                        <p className="text-3xl font-bold text-success">70%</p>
                      </div>
                      <TrendingUp className="w-12 h-12 text-success opacity-50" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Losses</p>
                        <p className="text-3xl font-bold text-destructive">30%</p>
                      </div>
                      <TrendingUp className="w-12 h-12 text-destructive opacity-50 rotate-180" />
                    </div>
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                      <p className="text-sm text-muted-foreground">Average Win/Loss Ratio</p>
                      <p className="text-2xl font-bold text-primary">2.33:1</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="riskReward">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Risk/Reward Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={riskRewardData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="rr" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="trades" name="Number of Trades" radius={[8, 8, 0, 0]}>
                      {riskRewardData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trades">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Monthly Trading Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={monthlyTradesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="wins" fill="hsl(var(--success))" name="Wins" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="losses" fill="hsl(var(--destructive))" name="Losses" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
