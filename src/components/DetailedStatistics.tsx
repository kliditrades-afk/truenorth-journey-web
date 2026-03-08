import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sigma, Crosshair, ChartSpline, ScanEye, Clock, ShieldHalf, Brain } from "lucide-react";
import { 
  systemExpectancy,
  mentalCapitalStrain,
  keyPerformanceIndicators, 
  profitabilityStats, 
  psychologyMetrics,
  profitabilityDurabilityMetrics,
  systemMechanicalAnalysis
} from "@/data/statistics";


export const DetailedStatistics = () => {

  return (
    <section id="detailed-statistics" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">My Verified Trading Performance</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="metallic-accent">Statistics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            In-depth analysis of trading performance, system mechanics, and psychology resilience metrics
          </p>
        </div>

        <Tabs defaultValue="system" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="system" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">System Expectancy</span>
              <span className="sm:hidden">Expectancy</span>
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Performance KPIs</span>
              <span className="sm:hidden">KPIs</span>
            </TabsTrigger>
            <TabsTrigger value="psychology" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Psychology Metrics</span>
              <span className="sm:hidden">Psychology</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="metallic-surface bg-gradient-card shadow-card relative overflow-hidden">
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-primary/20 backdrop-blur-sm text-primary-foreground text-xs font-medium px-2 py-1 rounded-full border border-primary/30">
                    (over 100+ trades)
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sigma className="w-5 h-5 metallic-icon" />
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

              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crosshair className="w-5 h-5 metallic-icon" />
                    Mental Capital Strain Index (MCSI)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Formula:</p>
                    <p className="font-mono text-xs text-foreground bg-muted/50 p-2 rounded">{mentalCapitalStrain.formula}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Calculation:</p>
                    <p className="font-mono text-foreground bg-muted/50 p-2 rounded">{mentalCapitalStrain.calculation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Result:</p>
                    <p className="text-3xl font-bold text-success">{mentalCapitalStrain.result}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartSpline className="w-5 h-5 metallic-icon" />
                    Profitability Durability Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground mb-2">{profitabilityDurabilityMetrics.title}</p>
                    <p className="font-mono text-foreground bg-muted/50 p-2 rounded text-sm mb-2">{profitabilityDurabilityMetrics.formula}</p>
                    <p className="text-sm text-muted-foreground">{profitabilityDurabilityMetrics.description}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ScanEye className="w-5 h-5 metallic-icon" />
                    System Mechanical Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground mb-3">{systemMechanicalAnalysis.title}</p>
                    <p className="text-sm text-muted-foreground">{systemMechanicalAnalysis.description}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="metallic-surface bg-gradient-card shadow-card relative overflow-hidden">
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-primary/20 backdrop-blur-sm text-primary-foreground text-xs font-medium px-2 py-1 rounded-full border border-primary/30">
                    (over 100+ trades)
                  </div>
                </div>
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

              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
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


          <TabsContent value="psychology" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 metallic-icon" />
                    Psychology Resilience Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium text-foreground">1. Max average DD - 5-6 losses</span>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium text-primary">2. Longest Losing Streak-</span>
                      <p className="text-sm text-muted-foreground mt-1">8 consecutive losses</p>
                      <p className="text-xs text-primary mt-2">why it matters? to test your emotional resilience and belief in the system</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium text-primary">3. Average trades per month-</span>
                      <p className="text-sm text-muted-foreground mt-1">an average of 10-13 trades a month</p>
                      <p className="text-xs text-primary mt-2">why it matters? allows you to identify trades without looking for trades that are not there.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="metallic-surface bg-gradient-card shadow-card overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldHalf className="w-5 h-5 metallic-icon" />
                    Psychology Resilience Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {psychologyMetrics.map((metric, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <span className="text-muted-foreground">{metric.label}</span>
                      <span className="font-semibold text-foreground text-sm">{metric.value}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
