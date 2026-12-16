import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { formatHours } from "@/lib/duration";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Download, 
  Share2, 
  Search, 
  Copy, 
  Check, 
  Twitter, 
  ArrowLeft,
  TrendingUp,
  DollarSign,
  Target,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  Clock,
  AlertCircle,
  Sigma,
  ScanEye,
  Wallet,
  Gem
} from "lucide-react";
import { toast } from "sonner";
import { toPng } from "html-to-image";
import { QRCodeSVG } from "qrcode.react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  Legend
} from "recharts";

import tntLogo from "@/assets/tnt-logo-diamond.jpeg";
import { BlueprintCalendar } from "@/components/BlueprintCalendar";

interface Certificate {
  id: string;
  certificate_type: string;
  file_name: string;
  uploaded_at: string;
  capital_allocation: number | null;
  payout_amount: number | null;
  challenge_account_spend: number | null;
  payout_processing_hours: number | null;
  status: 'active' | 'lost' | 'withdrawn' | 'under_process';
  description: string | null;
  phase_type: 'challenge' | 'funded';
}

interface TransactionRow {
  date: string;
  event: string;
  accSize: number;
  netChange: number;
  propFirm: string;
}

const CHART_COLORS = [
  "hsl(var(--violet))",
  "hsl(var(--lime))",
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--success))",
  "hsl(var(--warning))",
  "hsl(var(--destructive))",
  "hsl(var(--muted-foreground))",
];

const ACCOUNT_SIZE_COLORS: Record<string, string> = {
  "$200K": "hsl(var(--violet))",
  "$100K": "hsl(var(--accent))",
  "$50K": "hsl(var(--primary))",
  "$25K": "hsl(var(--lime))",
  "$10K": "hsl(var(--success))",
  "$5K": "hsl(var(--warning))",
};

// Status colors for the status distribution pie chart
const STATUS_COLORS: Record<string, string> = {
  "Active": "hsl(var(--lime))",
  "Lost": "hsl(var(--destructive))",
  "Withdrawn": "hsl(var(--muted-foreground))",
  "Under Process": "hsl(var(--violet))",
};

export default function DetailedStats() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const exportCardRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useEffect(() => {
    fetchCertificates();
  }, []);

  // Always reset to top on mount — prevents anchoring to calendar/mid-page
  useEffect(() => {
    // "instant" is not a valid ScrollBehavior enum in Safari < 15.4 and throws
    window.scrollTo({ top: 0, left: 0, behavior: "auto" as ScrollBehavior });
  }, []);

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("uploaded_at", { ascending: false });

      if (error) {
        console.error("Error fetching certificates:", error);
        return;
      }

      setCertificates((data || []) as Certificate[]);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    } finally {
      setLoading(false);
    }
  };

  // Derived statistics
  // IMPORTANT: 'under_process' status is EXCLUDED from:
  // - Current Funded Amount (only 'active' counts)
  // - Pass Rate calculations (only resolved statuses count)
  // But INCLUDED in:
  // - Challenge Spend (all purchases count for cost tracking)
  // - Transaction table display

  const currentFundedAmount = certificates
    .filter((c) => c.status === "active" && c.certificate_type === "funding")
    .reduce((sum, c) => sum + (c.capital_allocation || 0), 0);

  const totalPayouts = certificates.reduce(
    (sum, c) => sum + (c.payout_amount || 0),
    0
  );

  // Challenge spend includes ALL statuses including 'under_process'
  const totalChallengeSpend = certificates.reduce(
    (sum, c) => sum + (c.challenge_account_spend || 0),
    0
  );

  const currentPnL = totalPayouts - totalChallengeSpend;

  // For pass rate calculations, EXCLUDE 'under_process' - only count resolved evaluations
  const resolvedFundingCerts = certificates.filter(
    (c) => c.certificate_type === "funding" && c.status !== "under_process"
  );
  
  const totalEvaluations = resolvedFundingCerts.length;

  const activeEvaluations = certificates.filter(
    (c) => c.certificate_type === "funding" && c.status === "active"
  ).length;

  const activeFundedAccs = certificates.filter(
    (c) => c.status === "active" && c.certificate_type === "funding"
  ).length;

  const failedChallenges = certificates.filter(
    (c) => c.status === "lost" && c.phase_type === "challenge"
  ).length;

  const failedFundedAccs = certificates.filter(
    (c) => c.status === "lost" && c.phase_type === "funded"
  ).length;

  const totalPayoutCount = certificates.filter(
    (c) => c.payout_amount && c.payout_amount > 0
  ).length;

  // Count of under_process evaluations (for reference)
  const underProcessCount = certificates.filter(
    (c) => c.certificate_type === "funding" && c.status === "under_process"
  ).length;

  // Pass rates - ONLY based on resolved evaluations (excludes 'under_process')
  const completeChallengePassRate = totalEvaluations > 0 
    ? Math.round((activeFundedAccs / totalEvaluations) * 100) 
    : 0;
  
  const reachedFundedPercent = totalEvaluations > 0 
    ? Math.round((activeFundedAccs / totalEvaluations) * 100) 
    : 0;
  
  // ROI % = [(Gain - Cost) / Cost] × 100
  const roiPercent = totalChallengeSpend > 0
    ? Math.round(((totalPayouts - totalChallengeSpend) / totalChallengeSpend) * 100)
    : 0;

  // Transaction data for table - includes all statuses including 'under_process'
  const transactions: TransactionRow[] = certificates.map((cert) => ({
    date: new Date(cert.uploaded_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    event: cert.status === "lost" 
      ? "Failed" 
      : cert.status === "under_process"
        ? "Under Process"
        : cert.payout_amount && cert.payout_amount > 0 
          ? "Payout" 
          : "Purchase",
    accSize: cert.capital_allocation || 0,
    netChange: cert.payout_amount 
      ? cert.payout_amount 
      : -(cert.challenge_account_spend || 0),
    propFirm: extractPropFirm(cert.file_name),
  }));

  function extractPropFirm(fileName: string): string {
    // Requirement: pull firm name directly from certificates.file_name.
    // We take the leading chunk of the filename (before common separators) as the firm name,
    // then lightly normalize known stylings. Never return "Unknown".

    const original = (fileName || "").trim();
    if (!original) return "Other";

    const withoutExt = original.replace(/\.[a-z0-9]+$/i, "");

    // e.g. "The Trading Pit - Payout 8000" -> "The Trading Pit"
    // e.g. "For Traders_Payout_7480" -> "For Traders"
    const firstChunk = withoutExt
      .split(/\s*(?:\-|–|—|\||•)\s*/)[0]
      .replace(/[\_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const candidate = firstChunk.length > 1 ? firstChunk : withoutExt;

    const normalized = candidate
      .replace(/\bthe\s*5\s*ers\b/i, "The5ers")
      .replace(/\bmy\s*forex\s*funds\b/i, "MyForexFunds")
      .replace(/\btrue\s*forex\s*funds\b/i, "True Forex Funds")
      .replace(/\bat\s*funded\b/i, "ATFunded")
      .replace(/\bfunded\s*next\b/i, "FundedNext")
      .replace(/\bfunder\s*pro\b/i, "FunderPro")
      .replace(/\bfunding\s*pips\b/i, "FundingPips")
      .replace(/\balpha\s*capital\b/i, "Alpha Capital")
      .replace(/\bblue\s*guardian\b/i, "Blue Guardian")
      .trim();

    const looksLower = normalized === normalized.toLowerCase();
    const finalName = looksLower
      ? normalized.replace(/\b\w/g, (c) => c.toUpperCase())
      : normalized;

    return finalName || "Other";
  }

  // Filter transactions based on search
  const filteredTransactions = transactions.filter((t) =>
    t.propFirm.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.date.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // PnL chart data - individual entries sorted chronologically for cumulative line
  const sortedCertificates = [...certificates].sort(
    (a, b) => new Date(a.uploaded_at).getTime() - new Date(b.uploaded_at).getTime()
  );
  
  let runningTotal = 0;
  const pnlChartData = sortedCertificates.map((cert) => {
    const change = (cert.payout_amount || 0) - (cert.challenge_account_spend || 0);
    runningTotal += change;
    const date = new Date(cert.uploaded_at);
    return {
      date: date.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      fullDate: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      cumulative: runningTotal,
      change,
    };
  });

  // Account types pie chart - FUNDING ONLY (not payouts)
  const fundingCertificates = certificates.filter((c) => c.certificate_type === "funding");
  const accountSizes = fundingCertificates.reduce((acc, cert) => {
    const size = cert.capital_allocation || 0;
    let label = "$5K";
    if (size >= 200000) label = "$200K";
    else if (size >= 100000) label = "$100K";
    else if (size >= 50000) label = "$50K";
    else if (size >= 25000) label = "$25K";
    else if (size >= 10000) label = "$10K";
    
    if (!acc[label]) acc[label] = 0;
    acc[label]++;
    return acc;
  }, {} as Record<string, number>);

  const accountSizePieData = Object.entries(accountSizes).map(([name, value]) => ({
    name,
    value,
    color: ACCOUNT_SIZE_COLORS[name] || "hsl(var(--violet))",
  }));

  // Status distribution pie chart - shows Active, Lost, Withdrawn, Under Process
  const statusDistribution = fundingCertificates.reduce((acc, cert) => {
    let label = "Active";
    if (cert.status === "lost") label = "Lost";
    else if (cert.status === "withdrawn") label = "Withdrawn";
    else if (cert.status === "under_process") label = "Under Process";
    
    if (!acc[label]) acc[label] = 0;
    acc[label]++;
    return acc;
  }, {} as Record<string, number>);

  const statusPieChartData = Object.entries(statusDistribution).map(([name, value]) => ({
    name,
    value,
    color: STATUS_COLORS[name] || "hsl(var(--violet))",
  }));

  // Payouts by prop firm bar chart - extract from file_name
  const payoutsByFirm = certificates.reduce((acc, cert) => {
    if (cert.payout_amount && cert.payout_amount > 0) {
      const firm = extractPropFirm(cert.file_name);
      if (!acc[firm]) acc[firm] = 0;
      acc[firm] += cert.payout_amount;
    }
    return acc;
  }, {} as Record<string, number>);

  const barChartData = Object.entries(payoutsByFirm).map(([firm, amount], i) => ({
    firm,
    amount,
    fill: CHART_COLORS[i % CHART_COLORS.length],
  }));

  // Fees (challenge spend) by prop firm
  const feesByFirm = certificates.reduce((acc, cert) => {
    if (cert.challenge_account_spend && cert.challenge_account_spend > 0) {
      const firm = extractPropFirm(cert.file_name);
      if (!acc[firm]) acc[firm] = 0;
      acc[firm] += cert.challenge_account_spend;
    }
    return acc;
  }, {} as Record<string, number>);

  const feesBarChartData = Object.entries(feesByFirm)
    .sort((a, b) => b[1] - a[1])
    .map(([firm, amount], i) => ({
      firm,
      amount,
      fill: CHART_COLORS[i % CHART_COLORS.length],
    }));

  // Scatter chart data - uses actual payout_processing_hours from DB
  const scatterData = certificates
    .filter((c) => c.payout_amount && c.payout_amount > 0 && c.payout_processing_hours)
    .map((cert) => ({
      amount: cert.payout_amount || 0,
      time: cert.payout_processing_hours || 0,
      firm: extractPropFirm(cert.file_name),
    }));

  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return `$${value.toFixed(0)}`;
  };

  const formatLargeCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleDownloadCard = async () => {
    if (!exportCardRef.current) return;
    
    try {
      const dataUrl = await toPng(exportCardRef.current, {
        quality: 1,
        pixelRatio: 3,
        backgroundColor: "hsl(222, 47%, 6%)",
      });
      
      const link = document.createElement("a");
      link.download = `truenorthtradr-stats-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      
      toast.success("Stats card downloaded!");
    } catch (error) {
      console.error("Error generating image:", error);
      toast.error("Failed to download stats card");
    }
  };

  const handleDownloadQR = async () => {
    if (!qrRef.current) return;
    
    try {
      const dataUrl = await toPng(qrRef.current, {
        quality: 1,
        pixelRatio: 3,
        backgroundColor: "#ffffff",
      });
      
      const link = document.createElement("a");
      link.download = `truenorthtradr-qr-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      
      toast.success("QR code downloaded!");
    } catch (error) {
      console.error("Error generating QR:", error);
      toast.error("Failed to download QR code");
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    toast.success("URL copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "truenorthtradr Trading Statistics",
          text: "Check out my prop trading journey stats!",
          url: currentUrl,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    }
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(
      `Check out my prop trading journey stats! 📊\n\n💰 Total Payouts: ${formatLargeCurrency(totalPayouts)}\n📈 Current PnL: ${formatLargeCurrency(currentPnL)}\n\n`
    );
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(currentUrl)}`,
      "_blank"
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[110px]">
          <div className="container mx-auto px-4 py-12">
            <div className="space-y-8">
              {/* Header skeleton */}
              <div className="flex items-center gap-4 pb-6 border-b border-border/50">
                <div className="w-9 h-9 rounded-lg bg-muted animate-pulse" />
                <div className="space-y-2">
                  <div className="h-6 w-40 bg-muted rounded animate-pulse" />
                  <div className="h-4 w-28 bg-muted/70 rounded animate-pulse" />
                </div>
              </div>
              
              {/* Hero stats skeleton */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="stat-card p-4 sm:p-6" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="h-3 w-24 bg-muted rounded animate-pulse mb-3" />
                    <div className="h-8 sm:h-10 w-32 bg-muted rounded animate-pulse" />
                  </div>
                ))}
              </div>
              
              {/* Metrics row skeleton */}
              <div className="stat-card p-4 sm:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="text-center p-3 sm:p-4 rounded-lg bg-muted/40 dark:bg-secondary/50 border border-border/30">
                      <div className="h-2.5 w-16 bg-muted rounded animate-pulse mx-auto mb-2" />
                      <div className="h-6 w-12 bg-muted rounded animate-pulse mx-auto" />
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Charts row skeleton */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Transaction table skeleton */}
                <div className="stat-card lg:col-span-4 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-5 w-24 bg-muted rounded animate-pulse" />
                    <div className="h-5 w-16 bg-muted rounded animate-pulse" />
                  </div>
                  <div className="h-9 w-full bg-muted/60 rounded animate-pulse mb-4" />
                  <div className="space-y-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex gap-3 py-2" style={{ animationDelay: `${i * 50}ms` }}>
                        <div className="h-4 w-16 bg-muted rounded animate-pulse" />
                        <div className="h-4 w-14 bg-muted rounded animate-pulse" />
                        <div className="h-4 flex-1 bg-muted rounded animate-pulse" />
                        <div className="h-4 w-16 bg-muted rounded animate-pulse" />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Line chart skeleton */}
                <div className="stat-card lg:col-span-5 p-4">
                  <div className="h-5 w-32 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-3 w-48 bg-muted/60 rounded animate-pulse mb-4" />
                  <div className="h-64 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-muted/30 via-muted/50 to-muted/30 rounded-lg animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="p-3 rounded-full bg-muted/50 animate-pulse">
                        <TrendingUp className="w-6 h-6 text-muted-foreground/40" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Pie chart skeleton */}
                <div className="stat-card lg:col-span-3 p-4">
                  <div className="h-5 w-36 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-3 w-44 bg-muted/60 rounded animate-pulse mb-4" />
                  <div className="h-40 relative flex items-center justify-center">
                    <div className="relative">
                      <div className="w-28 h-28 rounded-full bg-muted animate-pulse" />
                      <div className="absolute inset-4 rounded-full bg-card" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Detailed Trading Statistics & Funded Account Payouts | truenorthtradr</title>
        <meta name="description" content="Real-time trading statistics dashboard showing funded accounts, challenge pass rates, payouts, and ROI across multiple prop firms. Verified data from a funded trader since 2022." />
        <link rel="canonical" href="https://truenorthtradr.com/detailed-stats" />
        <meta property="og:title" content="Detailed Trading Statistics & Funded Account Payouts | truenorthtradr" />
        <meta property="og:description" content="Real-time trading statistics dashboard showing funded accounts, challenge pass rates, payouts, and ROI across multiple prop firms." />
        <meta property="og:url" content="https://truenorthtradr.com/detailed-stats" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://truenorthtradr.com/og-detailed-stats.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Detailed Trading Statistics & Funded Account Payouts | truenorthtradr" />
        <meta name="twitter:description" content="Real-time trading statistics dashboard showing funded accounts, challenge pass rates, payouts, and ROI across multiple prop firms." />
        <meta name="twitter:image" content="https://truenorthtradr.com/og-detailed-stats.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Detailed Breakdown of Funded Accounts & Payouts",
            "description": "Real-time trading statistics dashboard tracking funded accounts, challenge pass rates, payouts, and ROI across multiple prop firms.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/detailed-stats" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Detailed Trading Statistics", "item": "https://truenorthtradr.com/detailed-stats" }
            ]
          })}
        </script>
      </Helmet>
    <div className="min-h-screen bg-background relative overflow-hidden grid-bg-subtle pb-16 lg:pb-0">
      <SystemStatusBar />

      <Navigation />
      
      <main className="pt-[110px] relative z-10">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          
          {/* SEO Intro Paragraph */}
          <p className="text-sm text-muted-foreground leading-relaxed max-w-4xl mb-10 font-body">
            This page documents my trading journey, showcasing funded accounts, challenge pass rates, payouts, and ROI across multiple prop firms.
          </p>
          
          {/* Header */}
          <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/50">
            <div className="flex items-center gap-4">
              <Link to="/more-achievements" className="text-muted-foreground">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="w-9 h-9 overflow-hidden">
                <img src={tntLogo} alt="truenorthtradr" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="font-mono text-lg sm:text-xl font-bold text-foreground"><span className="metallic-accent">truenorthtradr</span></h1>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Updated {currentDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                onClick={handleDownloadCard}
                className="gap-2 border border-border/50 font-mono text-xs uppercase tracking-wider"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </Button>
              <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 metallic-surface border border-primary/30 hover:border-primary/60 hover:shadow-glow transition-all duration-300">
                    <Share2 className="w-4 h-4 metallic-icon" />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[90vw] sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-lg">Share Your Stats</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3 sm:space-y-6 py-1 sm:py-4">
                    {/* QR Code */}
                    <div className="flex flex-col items-center gap-3">
                      <div 
                        ref={qrRef} 
                        className="bg-white p-2 sm:p-4 rounded-xl"
                      >
                        <QRCodeSVG
                          value={currentUrl}
                          size={120}
                          level="H"
                          fgColor="#000000"
                          bgColor="#ffffff"
                          className="w-[100px] h-[100px] sm:w-[180px] sm:h-[180px]"
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Scan to view on mobile</p>
                      <Button variant="outline" size="sm" onClick={handleDownloadQR} className="gap-2 metallic-surface border-primary/30 hover:border-primary/60">
                        <Download className="w-3.5 h-3.5 metallic-icon" />
                        Download QR Code
                      </Button>
                    </div>

                    {/* URL Copy */}
                    <div className="flex gap-2">
                      <Input 
                        value={currentUrl} 
                        readOnly 
                        className="font-mono text-xs sm:text-sm min-w-0"
                      />
                      <Button 
                        variant="outline" 
                        size="icon"
                        className="shrink-0"
                        onClick={handleCopyUrl}
                      >
                        {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>

                    {/* Share buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
                      {typeof navigator !== "undefined" && navigator.share && (
                        <Button variant="outline" onClick={handleNativeShare} className="gap-2 w-full sm:w-auto metallic-surface border-primary/30 hover:border-primary/60">
                           <Share2 className="w-4 h-4 metallic-icon" />
                           Share
                         </Button>
                       )}
                       <Button variant="outline" onClick={handleTwitterShare} className="gap-2 w-full sm:w-auto metallic-surface border-primary/30 hover:border-primary/60">
                         <Twitter className="w-4 h-4 metallic-icon" />
                         Twitter/X
                       </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </header>

          {/* Hero Stats Section - 5 cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <StatCard 
              label="Current Funded Amount" 
              value={formatLargeCurrency(currentFundedAmount)}
              variant="default"
            />
            <StatCard 
              label="All-Time Total Payouts" 
              value={formatLargeCurrency(totalPayouts)}
              variant="success"
            />
            <StatCard 
              label="Money Spent on Challenge Fees" 
              value={formatLargeCurrency(totalChallengeSpend)}
              variant="destructive"
            />
            <StatCard 
              label="Current PnL ($)" 
              value={formatLargeCurrency(currentPnL)}
              variant="primary"
            />
            {/* Under Process KPI Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity" />
              <Card className="relative stat-card border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-orange-500/5">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-amber-500 uppercase tracking-wider">Pending</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold font-mono text-amber-400">
                    {underProcessCount}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Evaluations Under Process
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Metrics Row - 8 metrics */}
          <Card className="stat-card mb-8 metallic-surface">
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
                <MetricItem label="Total Evaluations" value={totalEvaluations} />
                <MetricItem label="Active Evaluations" value={activeEvaluations} />
                <MetricItem label="Active Funded Accs" value={activeFundedAccs} />
                <MetricItem label="Failed Challenges" value={failedChallenges} />
                <MetricItem label="Failed Funded Accs" value={failedFundedAccs} />
                <MetricItem label="Total Payouts" value={totalPayoutCount} />
                <MetricItem label="Challenge Pass Rate" value={`${completeChallengePassRate}%`} subLabel="overall" />
                <MetricItem label="ROI %" value={`${roiPercent}%`} subLabel="return on spend" />
              </div>
            </CardContent>
          </Card>

          {/* Charts Row 1 */}
          <div className="grid lg:grid-cols-12 gap-6 mb-8">
            {/* Transaction Table */}
            <Card className="stat-card lg:col-span-4 metallic-surface">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center justify-between">
                  <span>Transactions</span>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {filteredTransactions.length} Rows
                  </Badge>
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 text-sm"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-80 overflow-y-auto scrollbar-thin">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-card border-b border-border">
                      <tr className="text-left text-xs text-muted-foreground uppercase tracking-wider">
                        <th className="px-3 py-2">Date</th>
                        <th className="px-3 py-2">Event</th>
                        <th className="px-3 py-2">Prop Firm</th>
                        <th className="px-3 py-2 text-right">Net $</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {filteredTransactions.slice(0, 20).map((t, i) => (
                        <tr key={i} className="hover:bg-muted/50 transition-colors">
                          <td className="px-3 py-2 font-mono text-xs">{t.date}</td>
                          <td className="px-3 py-2">
                            <Badge 
                              variant="secondary"
                              className={
                                t.event === "Payout" 
                                  ? "bg-success/10 text-success border-success/20" 
                                  : t.event === "Failed"
                                  ? "bg-destructive/10 text-destructive border-destructive/20"
                                  : t.event === "Under Process"
                                  ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                  : ""
                              }
                            >
                              {t.event}
                            </Badge>
                          </td>
                          <td className="px-3 py-2 text-xs text-muted-foreground truncate max-w-[100px]">
                            {t.propFirm}
                          </td>
                          <td className={`px-3 py-2 text-right font-mono font-semibold ${
                            t.netChange >= 0 ? "text-success" : "text-destructive"
                          }`}>
                            {t.netChange >= 0 ? "+" : ""}{formatLargeCurrency(t.netChange)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* PnL Line Chart */}
            <Card className="stat-card lg:col-span-5 metallic-surface">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary metallic-icon" />
                  <span className="metallic-accent">Current PnL in $USD</span>
                </CardTitle>
                <p className="text-xs text-muted-foreground">Payouts - Challenge Fees</p>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={pnlChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                        axisLine={{ stroke: "hsl(var(--border))" }}
                        interval="preserveStartEnd"
                        tickMargin={8}
                      />
                      <YAxis 
                        tickFormatter={formatCurrency}
                        tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                        axisLine={{ stroke: "hsl(var(--border))" }}
                        width={50}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          fontSize: "12px",
                          color: "hsl(var(--popover-foreground))",
                          padding: "8px 12px",
                        }}
                        itemStyle={{ color: "hsl(var(--popover-foreground))" }}
                        labelStyle={{ color: "hsl(var(--popover-foreground))", fontWeight: 600 }}
                        labelFormatter={(_, payload) => payload?.[0]?.payload?.fullDate || ""}
                        formatter={(value: number) => [formatLargeCurrency(value), "Cumulative PnL"]}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="cumulative" 
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))", strokeWidth: 0, r: 3 }}
                        activeDot={{ r: 5, fill: "hsl(var(--accent))", strokeWidth: 2, stroke: "white" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Account Status & Sizes Pie Charts - Combined Card */}
            <Card className="stat-card lg:col-span-3">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <PieChartIcon className="w-4 h-4 text-primary" />
                  Account Distribution
                </CardTitle>
                <p className="text-xs text-muted-foreground">Status & Capital Allocation Sizes</p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Status Distribution */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">By Status</p>
                  <div className="h-40 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusPieChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={35}
                          outerRadius={55}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {statusPieChartData.map((entry, index) => (
                            <Cell key={`status-cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                            color: "hsl(var(--popover-foreground))",
                            padding: "8px 12px",
                          }}
                          itemStyle={{ color: "hsl(var(--popover-foreground))" }}
                          labelStyle={{ color: "hsl(var(--popover-foreground))", fontWeight: 600 }}
                          formatter={(value: number, name: string) => [value, name]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <div className="text-lg font-bold font-mono">{fundingCertificates.length}</div>
                        <div className="text-[10px] text-muted-foreground">Total</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mt-2">
                    {statusPieChartData.map((entry) => (
                      <div key={entry.name} className="flex items-center gap-1 text-[10px]">
                        <div 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-muted-foreground">{entry.name} ({entry.value})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capital Allocation Sizes */}
                <div className="border-t border-border/50 pt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">By Account Size</p>
                  <div className="h-40 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={accountSizePieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={35}
                          outerRadius={55}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {accountSizePieData.map((entry, index) => (
                            <Cell key={`size-cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                            color: "hsl(var(--popover-foreground))",
                            padding: "8px 12px",
                          }}
                          itemStyle={{ color: "hsl(var(--popover-foreground))" }}
                          labelStyle={{ color: "hsl(var(--popover-foreground))", fontWeight: 600 }}
                          formatter={(value: number, name: string) => [value, name]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <div className="text-lg font-bold font-mono">{fundingCertificates.length}</div>
                        <div className="text-[10px] text-muted-foreground">Evals</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mt-2">
                    {accountSizePieData.map((entry) => (
                      <div key={entry.name} className="flex items-center gap-1 text-[10px]">
                        <div 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-muted-foreground">{entry.name} ({entry.value})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fees by Prop Firm */}
          <Card className="stat-card overflow-hidden mb-8 metallic-surface">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-destructive metallic-icon" />
                <span className="metallic-accent">Fees By Prop Firm</span>
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">
                Total challenge fees spent per prop firm
              </p>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="h-72">
                {feesBarChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={feesBarChartData} 
                      margin={{ top: 20, right: 20, bottom: 60, left: 10 }}
                      barCategoryGap="20%"
                    >
                      <defs>
                        {feesBarChartData.map((entry, index) => (
                          <linearGradient key={`fees-gradient-${index}`} id={`feesGradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={entry.fill} stopOpacity={1} />
                            <stop offset="100%" stopColor={entry.fill} stopOpacity={0.6} />
                          </linearGradient>
                        ))}
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.4} vertical={false} />
                      <XAxis 
                        dataKey="firm" 
                        tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }}
                        angle={-35}
                        textAnchor="end"
                        height={60}
                        axisLine={false}
                        tickLine={false}
                        interval={0}
                      />
                      <YAxis 
                        tickFormatter={formatCurrency}
                        tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                        axisLine={false}
                        tickLine={false}
                        width={45}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          fontSize: "12px",
                          color: "hsl(var(--popover-foreground))",
                          padding: "8px 12px",
                        }}
                        itemStyle={{ color: "hsl(var(--popover-foreground))" }}
                        labelStyle={{ color: "hsl(var(--popover-foreground))", fontWeight: 600 }}
                        formatter={(value: number) => [formatLargeCurrency(value), "Fees Spent"]}
                      />
                      <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                        {feesBarChartData.map((_, index) => (
                          <Cell key={`fees-cell-${index}`} fill={`url(#feesGradient-${index})`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <DollarSign className="w-12 h-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground text-sm">No fee data available yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Charts Row 2 */}
          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            {/* Bar Chart */}
            <Card className="stat-card overflow-hidden metallic-surface">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary metallic-icon" />
                  <span className="metallic-accent">Payouts By Prop Firm</span>
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  Total payouts received from each prop trading firm
                </p>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="h-80">
                  {barChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={barChartData} 
                        margin={{ top: 20, right: 20, bottom: 60, left: 10 }}
                        barCategoryGap="20%"
                      >
                        <defs>
                          {barChartData.map((entry, index) => (
                            <linearGradient key={`gradient-${index}`} id={`barGradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={entry.fill} stopOpacity={1} />
                              <stop offset="100%" stopColor={entry.fill} stopOpacity={0.6} />
                            </linearGradient>
                          ))}
                        </defs>
                        <CartesianGrid 
                          strokeDasharray="3 3" 
                          stroke="hsl(var(--border))" 
                          opacity={0.4}
                          vertical={false}
                        />
                        <XAxis 
                          dataKey="firm" 
                          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))", fontWeight: 500 }}
                          angle={-35}
                          textAnchor="end"
                          height={60}
                          axisLine={false}
                          tickLine={false}
                          interval={0}
                        />
                        <YAxis 
                          tickFormatter={formatCurrency}
                          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                          axisLine={false}
                          tickLine={false}
                          width={45}
                        />
                        <Tooltip 
                          cursor={{ fill: "hsl(var(--muted))", opacity: 0.3, radius: 4 }}
                          contentStyle={{ 
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                            padding: "12px 16px",
                            color: "hsl(var(--popover-foreground))",
                          }}
                          labelStyle={{ fontWeight: 600, marginBottom: 4, color: "hsl(var(--popover-foreground))" }}
                          formatter={(value: number) => [
                            <span key="value" className="font-mono font-bold" style={{ color: "hsl(var(--primary))" }}>{formatLargeCurrency(value)}</span>, 
                            "Total Payouts"
                          ]}
                        />
                        <Bar 
                          dataKey="amount" 
                          radius={[6, 6, 0, 0]}
                          maxBarSize={50}
                        >
                          {barChartData.map((entry, index) => (
                            <Cell 
                              key={`bar-${index}`} 
                              fill={`url(#barGradient-${index})`}
                              stroke={entry.fill}
                              strokeWidth={1}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <BarChart3 className="w-12 h-12 text-muted-foreground/30 mb-4" />
                      <p className="text-muted-foreground text-sm">No payout data available</p>
                      <p className="text-muted-foreground/60 text-xs mt-1">Data will appear when payouts are recorded</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Scatter Chart */}
            <Card className="stat-card metallic-surface">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary metallic-icon" />
                  <span className="metallic-accent">Payout Amount vs Time to Receive</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  {scatterData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart margin={{ top: 10, right: 10, bottom: 25, left: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis 
                          dataKey="time" 
                          name="Time (Hours)"
                          type="number"
                          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                          axisLine={{ stroke: "hsl(var(--border))" }}
                          tickFormatter={(v) => formatHours(v)}
                          label={{ 
                            value: "Time to Receive",
                            position: "bottom",
                            style: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
                          }}
                        />
                        <YAxis 
                          dataKey="amount"
                          name="Amount"
                          type="number"
                          tickFormatter={formatCurrency}
                          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                          axisLine={{ stroke: "hsl(var(--border))" }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                                  <p className="font-semibold text-foreground mb-1">{data.firm}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Payout: <span className="text-foreground font-mono">{formatLargeCurrency(data.amount)}</span>
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    Processing: <span className="text-foreground font-mono">{formatHours(data.time)}</span>
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Scatter 
                          data={scatterData} 
                          fill="hsl(var(--violet))"
                        />
                      </ScatterChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <Target className="w-12 h-12 text-muted-foreground/30 mb-4" />
                      <p className="text-muted-foreground text-sm">No payout timing data available</p>
                      <p className="text-muted-foreground/60 text-xs mt-1">Data will appear when payout processing times are recorded</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Blueprint Monthly Calendar — placed at the bottom, above the footer */}
          <BlueprintCalendar certificates={certificates as any} />

        </div>
      </main>
      <Footer />
      <MobileCommandDock />
      {/* Hidden Export Card — blueprint terminal, cyan/magenta */}
      <div className="fixed -left-[9999px] top-0">
        <div
          ref={exportCardRef}
          className="w-[760px] p-0 overflow-hidden"
          style={{
            background: "#000000",
            border: "1px solid rgba(21,211,223,0.35)",
            fontFamily: "'JetBrains Mono','Roboto Mono',monospace",
          }}
        >
          {/* Top accent rule */}
          <div className="h-[3px]" style={{ background: "linear-gradient(90deg, #15D3DF 0%, #15D3DF 50%, #E627C0 50%, #E627C0 100%)" }} />

          <div className="p-8">
            {/* Export Header */}
            <div className="flex items-center gap-4 pb-5 mb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
              <div className="w-12 h-12 overflow-hidden" style={{ border: "1px solid rgba(21,211,223,0.45)" }}>
                <img src={tntLogo} alt="truenorthtradr" className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold tracking-tight" style={{ color: "#15D3DF" }}>truenorthtradr</h2>
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/45">// funded_account_telemetry</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: "#E627C0" }}>generated</p>
                <p className="text-xs text-white/75">{currentDate}</p>
              </div>
            </div>

            {/* Hero stat */}
            <div
              className="mb-5 p-6 text-center"
              style={{
                border: `1px solid ${currentPnL >= 0 ? "rgba(21,211,223,0.45)" : "rgba(230,39,192,0.45)"}`,
                background: currentPnL >= 0 ? "rgba(21,211,223,0.06)" : "rgba(230,39,192,0.06)",
              }}
            >
              <p className="text-[9px] uppercase tracking-[0.35em] text-white/45 mb-2">current_pnl</p>
              <p className="text-5xl font-bold" style={{ color: currentPnL >= 0 ? "#15D3DF" : "#E627C0" }}>
                {formatLargeCurrency(currentPnL)}
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-3">
                roi <span style={{ color: roiPercent >= 0 ? "#15D3DF" : "#E627C0" }}>{roiPercent}%</span>
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-[1px] mb-5" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <ExportStatBox label="current_funded" value={formatLargeCurrency(currentFundedAmount)} color="#15D3DF" />
              <ExportStatBox label="total_payouts" value={formatLargeCurrency(totalPayouts)} color="#15D3DF" />
              <ExportStatBox label="challenge_spend" value={formatLargeCurrency(totalChallengeSpend)} color="#E627C0" />
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-7 gap-[1px] mb-6" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <ExportMetric label="evals" value={totalEvaluations} />
              <ExportMetric label="active" value={activeEvaluations} />
              <ExportMetric label="funded" value={activeFundedAccs} />
              <ExportMetric label="failed" value={failedChallenges} accent />
              <ExportMetric label="pending" value={underProcessCount} />
              <ExportMetric label="payouts" value={totalPayoutCount} />
              <ExportMetric label="pass_rate" value={`${completeChallengePassRate}%`} />
            </div>

            {/* Export Footer */}
            <div className="flex items-center justify-between pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5" style={{ background: "#15D3DF" }} />
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/45">live_data · utc</span>
              </div>
              <p className="text-[10px]" style={{ color: "rgba(230,39,192,0.7)" }}>truenorthtradr.com/detailed-stats</p>
            </div>
          </div>
        </div>
      </div>

    </div>
    </>
  );
}

// Sub-components
function StatCard({ 
  label, 
  value, 
  variant 
}: { 
  label: string; 
  value: string; 
  variant: "default" | "success" | "destructive" | "primary" 
}) {
  const colorClasses = {
    default: "text-foreground",
    success: "text-success",
    destructive: "text-destructive",
    primary: "text-primary",
  };

  return (
    <Card className="stat-card overflow-hidden metallic-surface">
      <CardContent className="p-4 sm:p-6">
        <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-2">
          {label}
        </p>
        <p className={`text-2xl sm:text-3xl lg:text-4xl font-bold font-mono ${colorClasses[variant]}`}>
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

function MetricItem({ 
  label, 
  value, 
  subLabel 
}: { 
  label: string; 
  value: string | number; 
  subLabel?: string 
}) {
  return (
    <div className="text-center p-3 sm:p-4 rounded-lg bg-muted/40 dark:bg-secondary/50 border border-border/30 hover:border-border/50 hover:bg-muted/60 dark:hover:bg-secondary/70 transition-all duration-200 metallic-surface">
      <p className="text-[9px] sm:text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5 leading-tight line-clamp-2">
        {label}
      </p>
      <p className="text-base sm:text-lg lg:text-2xl font-bold font-mono text-foreground">
        {value}
      </p>
      {subLabel && (
        <p className="text-[8px] text-muted-foreground/70 mt-0.5">{subLabel}</p>
      )}
    </div>
  );
}

function ExportStatBox({ 
  label, 
  value, 
  color 
}: { 
  label: string; 
  value: string; 
  color: string 
}) {
  return (
    <div
      className="p-4"
      style={{ backgroundColor: "#000000", border: `1px solid ${color}40` }}
    >
      <p className="text-[9px] uppercase tracking-[0.2em] text-white/45 mb-1.5">{label}</p>
      <p className="text-xl font-bold font-mono" style={{ color }}>{value}</p>
    </div>
  );
}

function ExportMetric({ 
  label, 
  value,
  accent
}: { 
  label: string; 
  value: number | string;
  accent?: boolean;
}) {
  return (
    <div
      className="p-3"
      style={{
        backgroundColor: "#000000",
        border: `1px solid ${accent ? "rgba(230,39,192,0.4)" : "rgba(21,211,223,0.28)"}`,
      }}
    >
      <p className="text-[9px] uppercase tracking-[0.15em] text-white/45">{label}</p>
      <p
        className="text-lg font-bold font-mono"
        style={{ color: accent ? "#E627C0" : "#FFFFFF" }}
      >
        {value}
      </p>
    </div>
  );
}
