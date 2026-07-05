import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sigma, Crosshair, ChartSpline, ScanEye, ShieldHalf, Brain } from "lucide-react";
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
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">My System Performance</span>
          <h2 className="text-foreground mt-2 mb-4">
            Trading <span className="metallic-accent">Statistics</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary mb-4" />
          <p className="text-sm text-muted-foreground max-w-2xl">
            In-depth analysis of trading performance, system mechanics, and psychology resilience metrics
          </p>
        </div>

        <Tabs defaultValue="system" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-card border border-border">
            <TabsTrigger value="system" className="font-mono text-xs uppercase tracking-wider">
              <span className="hidden sm:inline">System Expectancy</span>
              <span className="sm:hidden">Expectancy</span>
            </TabsTrigger>
            <TabsTrigger value="performance" className="font-mono text-xs uppercase tracking-wider">
              <span className="hidden sm:inline">Performance KPIs</span>
              <span className="sm:hidden">KPIs</span>
            </TabsTrigger>
            <TabsTrigger value="psychology" className="font-mono text-xs uppercase tracking-wider">
              <span className="hidden sm:inline">Psychology Metrics</span>
              <span className="sm:hidden">Psychology</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="system" className="space-y-0 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
              <div className="p-6 border-b lg:border-b-0 lg:border-r border-border">
                <div className="flex items-center gap-2 mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  (over 100+ trades)
                </div>
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <Sigma className="w-4 h-4 text-primary" />
                  System Expectancy
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Formula:</p>
                    <p className="font-mono text-xs text-foreground bg-muted/30 p-2 border border-border">{systemExpectancy.formula}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Calculation:</p>
                    <p className="font-mono text-xs text-foreground bg-muted/30 p-2 border border-border">{systemExpectancy.calculation}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Result:</p>
                    <p className="font-mono text-2xl font-black text-success">{systemExpectancy.result}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">Average return per trade in R or dollars</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <Crosshair className="w-4 h-4 text-primary" />
                  Mental Capital Strain Index (MCSI)
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Formula:</p>
                    <p className="font-mono text-[10px] text-foreground bg-muted/30 p-2 border border-border">{mentalCapitalStrain.formula}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Calculation:</p>
                    <p className="font-mono text-xs text-foreground bg-muted/30 p-2 border border-border">{mentalCapitalStrain.calculation}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Result:</p>
                    <p className="font-mono text-2xl font-black text-success">{mentalCapitalStrain.result}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border border-t-0">
              <div className="p-6 border-b lg:border-b-0 lg:border-r border-border">
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <ChartSpline className="w-4 h-4 text-primary" />
                  Profitability Durability Metrics
                </h3>
                <p className="font-mono text-xs font-bold text-foreground mb-2">{profitabilityDurabilityMetrics.title}</p>
                <p className="font-mono text-[10px] text-foreground bg-muted/30 p-2 border border-border mb-2">{profitabilityDurabilityMetrics.formula}</p>
                <p className="text-xs text-muted-foreground">{profitabilityDurabilityMetrics.description}</p>
              </div>

              <div className="p-6">
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <ScanEye className="w-4 h-4 text-primary" />
                  System Mechanical Analysis
                </h3>
                <p className="font-mono text-xs font-bold text-foreground mb-2">{systemMechanicalAnalysis.title}</p>
                <p className="text-xs text-muted-foreground">{systemMechanicalAnalysis.description}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-0 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
              <div className="p-6 border-b lg:border-b-0 lg:border-r border-border">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">(over 100+ trades)</div>
                <h3 className="font-mono text-sm font-bold text-foreground mb-4">Key Performance Indicators</h3>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="font-mono text-[10px] uppercase">Metric</TableHead>
                      <TableHead className="font-mono text-[10px] uppercase">Value</TableHead>
                      <TableHead className="font-mono text-[10px] uppercase">Interpretation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {keyPerformanceIndicators.map((kpi, index) => (
                      <TableRow key={index} className="border-border">
                        <TableCell className="font-mono text-xs">{kpi.metric}</TableCell>
                        <TableCell className="font-mono text-xs font-bold text-primary">{kpi.value}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{kpi.interpretation}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="p-6">
                <h3 className="font-mono text-sm font-bold text-foreground mb-4">Model Profitability Stats</h3>
                <div className="space-y-0 border border-border">
                  {profitabilityStats.map((stat, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border-b border-border last:border-b-0">
                      <span className="font-mono text-xs text-muted-foreground">{stat.label}</span>
                      <span className="font-mono text-xs font-bold text-foreground">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="psychology" className="space-y-0 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
              <div className="p-6 border-b lg:border-b-0 lg:border-r border-border">
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <Brain className="w-4 h-4 text-primary" />
                  Psychology Resilience Metrics
                </h3>
                <div className="space-y-0 border border-border">
                  <div className="p-3 border-b border-border">
                    <span className="font-mono text-xs font-bold text-foreground">1. Max average DD - 4-5 losses</span>
                  </div>
                  <div className="p-3 border-b border-border">
                    <span className="font-mono text-xs font-bold text-primary">2. Longest Losing Streak—</span>
                    <p className="text-xs text-muted-foreground mt-1">8 consecutive losses</p>
                    <p className="font-mono text-[10px] text-primary mt-1">why it matters? to test your emotional resilience and belief in the system</p>
                  </div>
                  <div className="p-3">
                    <span className="font-mono text-xs font-bold text-primary">3. Average trades per month—</span>
                    <p className="text-xs text-muted-foreground mt-1">an average of 20-40 trades a month</p>
                    <p className="font-mono text-[10px] text-primary mt-1">why it matters? allows you to identify trades without looking for trades that are not there.</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="flex items-center gap-2 font-mono text-sm font-bold text-foreground mb-4">
                  <ShieldHalf className="w-4 h-4 text-primary" />
                  Psychology Resilience Overview
                </h3>
                <div className="space-y-0 border border-border">
                  {psychologyMetrics.map((metric, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border-b border-border last:border-b-0">
                      <span className="font-mono text-xs text-muted-foreground">{metric.label}</span>
                      <span className="font-mono text-xs font-bold text-foreground">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
