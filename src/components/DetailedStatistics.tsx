import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Target, BarChart3, Calculator, Clock, Shield } from "lucide-react";
import { 
  systemExpectancy, 
  keyPerformanceIndicators, 
  profitabilityStats, 
  quarterlyStats, 
  psychologyMetrics, 
  backtestComments 
} from "@/data/statistics";

export const DetailedStatistics = () => {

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