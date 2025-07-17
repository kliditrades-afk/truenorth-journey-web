import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Target, BarChart3, Calculator, Clock, Shield } from "lucide-react";

export const DetailedStatistics = () => {
  const systemExpectancy = {
    formula: "E = (win% x AvgWin) - (loss% x AvgLoss)",
    calculation: "(51.1% x 3,100) - (48.9% x 1,000) = 1,098.79",
    result: 1098.79
  };

  const keyPerformanceIndicators = [
    { metric: "Profit Factor", value: "3.25", interpretation: "Strong- a little over $3 earned per $1 lost" },
    { metric: "Payoff Ratio", value: "3.1", interpretation: "Excellent- average win is 3.15x the loss" },
    { metric: "Expectancy", value: "1098.79", interpretation: "Very High- depending on unit size ($ or R)" },
    { metric: "Sharpe Ratio", value: "0.43", interpretation: "Low" },
    { metric: "Average holding time", value: "1.25", interpretation: "" }
  ];

  const profitabilityStats = [
    { label: "Win Rate", value: "51.1%" },
    { label: "Max Losing Streak", value: "5-6 consecutive losses" },
    { label: "Worst Case Max Losing Streak", value: "10-12 consecutive losses" },
    { label: "Profit Factor", value: "3.25" },
    { label: "Payoff Ratio", value: "3.1" },
    { label: "Average Holding Time", value: "1.43 hrs" }
  ];

  const quarterlyStats = [
    {
      quarter: "Q1 2024",
      months: [
        { month: "JANUARY", trades: "3 trades| 1L | 2W", winRate: "66.6%" },
        { month: "FEBRUARY", trades: "10 trades| 5W| 5L", winRate: "50%" },
        { month: "MARCH", trades: "5 trades| 3W| 2L", winRate: "60%" }
      ],
      summary: "18 trades /9 wins / 9 losses 50%"
    },
    {
      quarter: "Q2 2024", 
      months: [
        { month: "APRIL", trades: "6 trades| 4W| 2L", winRate: "66.6%" },
        { month: "MAY", trades: "3 trades | 1 W| 2L", winRate: "33.3%" },
        { month: "JUNE", trades: "5 trades| 4W| 1L", winRate: "80%" }
      ],
      summary: "14 trades/ 9 wins/ 5 losses 64.2%"
    },
    {
      quarter: "Q3 2024",
      months: [
        { month: "JULY", trades: "2 trades| 1W| 1L", winRate: "50%" },
        { month: "AUGUST", trades: "6 trades| 6L", winRate: "0%" },
        { month: "SEPTEMBER", trades: "1 trades| 1W", winRate: "100%" }
      ],
      summary: "9 trades/ 2 wins/ 7 losses 22%"
    },
    {
      quarter: "Q4 2024",
      months: [
        { month: "OCTOBER", trades: "7 trades| 3W| 4L", winRate: "42.8%" },
        { month: "NOVEMBER", trades: "2 trades| 1W| 1L", winRate: "50%" },
        { month: "DECEMBER", trades: "4 trades| 2W| 2L", winRate: "50%" }
      ],
      summary: "13 trades/ 6 wins/ 7 losses 46%"
    }
  ];

  const psychologyMetrics = [
    { label: "Average RR Target", value: "3:1RR" },
    { label: "Max DD", value: "5-6 losses" },
    { label: "Longest Losing Streak", value: "4 consecutive losses twice in 8 months" },
    { label: "Average Time in Drawdown", value: "15 days (2 weeks) minimum" }
  ];

  const backtestComments = {
    "January 2025": [
      "6 trades taken on January 4 wins 2 losses",
      "Execute as soon as you get the signal",
      "PD-arrays are good for anticipating entry points for better execution",
      "Good RR which averaged 3.26R",
      "Win rate of 66%"
    ],
    "February 2025": [
      "7 trades taken 3 wins 4 losses",
      "Execution was good",
      "Good RR to allow healthy profits at the end of it all with an average RR of 3.35R",
      "The months winrate was 42%"
    ],
    "March 2025": [
      "6 trades taken 3 wins 3 losses",
      "Execution was good",
      "RR averaged at 3:1"
    ]
  };

  return (
    <section id="detailed-statistics" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Comprehensive Analytics</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Statistics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            In-depth analysis of trading performance, system mechanics, and psychology resilience metrics
          </p>
        </div>

        <Tabs defaultValue="system" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="system">System Expectancy</TabsTrigger>
            <TabsTrigger value="performance">Performance KPIs</TabsTrigger>
            <TabsTrigger value="quarterly">Quarterly Stats</TabsTrigger>
            <TabsTrigger value="psychology">Psychology Metrics</TabsTrigger>
          </TabsList>

          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-primary" />
                    System Expectancy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Formula:</p>
                    <p className="font-mono text-foreground bg-muted/50 p-2 rounded">{systemExpectancy.formula}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Calculation:</p>
                    <p className="font-mono text-foreground bg-muted/50 p-2 rounded">{systemExpectancy.calculation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Result:</p>
                    <p className="text-3xl font-bold text-success">{systemExpectancy.result}</p>
                    <p className="text-sm text-muted-foreground">Average return per trade in R or dollars</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-warning mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Longest Losing Streak</p>
                      <p className="text-sm text-muted-foreground">4 consecutive losses twice in 8 months</p>
                      <p className="text-xs text-primary mt-1">Why it matters: Tests emotional resilience and belief in the system</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <Clock className="w-5 h-5 text-info mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Average Time in Drawdown</p>
                      <p className="text-sm text-muted-foreground">15 days (2 weeks) minimum</p>
                      <p className="text-xs text-primary mt-1">Why it matters: Tells you how long you need to endure discomfort</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-success mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Trading Efficiency Ratio</p>
                      <p className="text-sm text-muted-foreground">E = NET R/Max Potential R</p>
                      <p className="text-xs text-primary mt-1">Measures how much of your possible edge you're actually capturing</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle>Key Performance Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Metric</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Interpretation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {keyPerformanceIndicators.map((kpi, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{kpi.metric}</TableCell>
                          <TableCell className="font-bold text-primary">{kpi.value}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{kpi.interpretation}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle>Model Profitability Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {profitabilityStats.map((stat, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-muted-foreground">{stat.label}</span>
                      <span className="font-semibold text-foreground">{stat.value}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="quarterly" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {quarterlyStats.map((quarter, index) => (
                <Card key={index} className="bg-gradient-card shadow-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{quarter.quarter}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {quarter.months.map((month, monthIndex) => (
                      <div key={monthIndex} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-foreground">{month.month}</p>
                          <p className="text-sm text-muted-foreground">{month.trades}</p>
                        </div>
                        <Badge variant={parseFloat(month.winRate) >= 50 ? "default" : "destructive"}>
                          {month.winRate}
                        </Badge>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-border">
                      <p className="text-sm font-medium text-foreground">{quarter.summary}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>2025 Backtest Comments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(backtestComments).map(([month, comments]) => (
                  <div key={month}>
                    <h4 className="font-semibold text-foreground mb-3">{month}</h4>
                    <div className="space-y-2">
                      {comments.map((comment, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-primary font-bold">{index + 1}.</span>
                          <p className="text-sm text-muted-foreground">{comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="psychology" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Psychology Resilience Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {psychologyMetrics.map((metric, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-muted-foreground">{metric.label}</span>
                      <span className="font-semibold text-foreground">{metric.value}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardHeader>
                  <CardTitle>System Mechanics Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">Q3 2024 Performance Review</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      The system seemed to go through a rough patch in the 3rd quarter with a 22% win rate and a total of 9 trades.
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      It is observed that the markets are choppy and lacking clear direction.
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      An adjustment would be to target 1:1 during this period as it is normally a sideways quarter.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      When 1:1 was targeted, a total of 6R would have been made in the quarter.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};