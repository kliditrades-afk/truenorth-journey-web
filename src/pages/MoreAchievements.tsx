import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Award, TrendingUp, DollarSign, Calendar, FileText, Target, ExternalLink, ArrowLeft, Clock, BarChart3, Trophy, Gem, Flame, Banknote, Wallet, Share2, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";


interface Certificate {
  id: string;
  slug: string | null;
  certificate_type: string;
  file_name: string;
  file_path: string;
  image_url: string | null;
  description: string | null;
  uploaded_at: string;
  capital_allocation: number | null;
  payout_amount: number | null;
  challenge_account_spend: number | null;
  status: 'active' | 'lost' | 'withdrawn' | 'under_process';
  phase_type: 'challenge' | 'funded';
}

export default function MoreAchievements() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCapital, setActiveCapital] = useState(0);
  const [lostCapital, setLostCapital] = useState(0);
  const [totalPayouts, setTotalPayouts] = useState(0);
  const [totalChallengeSpend, setTotalChallengeSpend] = useState(0);
  const [underProcessCount, setUnderProcessCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date-desc");
  const [viewingCertificate, setViewingCertificate] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [activeHashId, setActiveHashId] = useState<string | null>(null);
  const { toast } = useToast();
  useEffect(() => {
    fetchCertificates();
  }, []);

  // Smooth-scroll to a certificate when arriving via #cert-{id}
  useEffect(() => {
    if (loading || certificates.length === 0) return;
    const applyHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#cert-")) return;
      const id = hash.replace("#cert-", "");
      const exists = certificates.some((c) => c.id === id);
      if (!exists) return;
      setActiveHashId(id);
      // Defer to next frame so the card is mounted
      requestAnimationFrame(() => {
        const el = document.getElementById(`cert-${id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [loading, certificates]);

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

      const allCertificates = (data || []) as Certificate[];
      setCertificates(allCertificates);
      
      const active = allCertificates.reduce((sum, cert) => {
        return cert.status === 'active' ? sum + (cert.capital_allocation || 0) : sum;
      }, 0);
      
      // Lost Capital only aggregates 'funded' phase entries (excludes challenge failures)
      const lost = allCertificates.reduce((sum, cert) => {
        return (cert.status === 'lost' && cert.phase_type === 'funded') ? sum + (cert.capital_allocation || 0) : sum;
      }, 0);
      
      const payouts = allCertificates.reduce((sum, cert) => sum + (cert.payout_amount || 0), 0);
      const challengeSpend = allCertificates.reduce((sum, cert) => sum + (cert.challenge_account_spend || 0), 0);
      const underProcess = allCertificates.filter(cert => cert.status === 'under_process').length;
      
      setActiveCapital(active);
      setLostCapital(lost);
      setTotalPayouts(payouts);
      setTotalChallengeSpend(challengeSpend);
      setUnderProcessCount(underProcess);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCertificateIcon = (type: string, status?: string) => {
    if (status === "under_process") return Clock;
    switch (type) {
      case "funding": return DollarSign;
      case "payout": return TrendingUp;
      default: return Award;
    }
  };

  const getCertificateTitle = (fileName: string, type: string) => {
    const cleanName = fileName
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
    return cleanName || `${type.charAt(0).toUpperCase() + type.slice(1)} Certificate`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric"
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD",
      minimumFractionDigits: 0, maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return "bg-success/10 text-success border-success/20";
      case 'lost': return "bg-destructive/10 text-destructive border-destructive/20";
      case 'withdrawn': return "bg-muted text-muted-foreground border-muted";
      case 'under_process': return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      default: return "bg-muted text-muted-foreground border-muted";
    }
  };

  const getStatusLabel = (status: string) => {
    if (status === 'under_process') return 'Under Process';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'funding': return "bg-primary/10 text-primary border-primary/20";
      case 'payout': return "bg-success/10 text-success border-success/20";
      default: return "bg-muted text-muted-foreground border-muted";
    }
  };

  const getTypeIcon = (type: string, status?: string) => {
    const Icon = getCertificateIcon(type, status);
    const iconColor = status === 'under_process' ? 'text-amber-500' : '';
    return <Icon className={`w-5 h-5 ${iconColor} metallic-icon`} />;
  };

  const getCertificateImageUrl = (certificate: Certificate): string => {
    if (certificate.image_url) return certificate.image_url;
    if (certificate.file_path.includes("FOR TRADERS P1") || certificate.file_name.includes("FOR TRADERS P1")) {
      return "/lovable-uploads/8e0048d7-cfe7-49ed-84dd-a3a7049f0c77.webp";
    }
    if (certificate.certificate_type === 'funding') {
      const { data } = supabase.storage.from("funding-certificates").getPublicUrl(certificate.file_path);
      return data.publicUrl;
    } else if (certificate.certificate_type === 'payout') {
      const { data } = supabase.storage.from("payout-certificates").getPublicUrl(certificate.file_path);
      return data.publicUrl;
    }
    const { data } = supabase.storage.from("certificates").getPublicUrl(certificate.file_path);
    return data.publicUrl;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[110px]">
          <div className="container mx-auto px-6 py-20">
            <div className="text-center">
              <div className="h-8 bg-muted w-64 mx-auto mb-4" />
              <div className="h-4 bg-muted w-96 mx-auto" />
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
        {(() => {
          const focused = activeHashId ? certificates.find(c => c.id === activeHashId) : null;
          const baseTitle = "Funded Account Milestones & Trading Achievements | truenorthtradr";
          const baseDesc = "Complete collection of verified funded account milestones, payouts, and trading achievements across multiple prop firms. Browse all certificates with proof.";
          const baseUrl = "https://truenorthtradr.com/more-achievements";
          const baseImg = "https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png";

          const title = focused
            ? `${getCertificateTitle(focused.file_name, focused.certificate_type)} — Verified ${focused.certificate_type === 'payout' ? 'Payout' : 'Trading'} Certificate | truenorthtradr`
            : baseTitle;
          const desc = focused
            ? `${getCertificateTitle(focused.file_name, focused.certificate_type)} — ${focused.description || 'Verified prop firm trading certificate.'}${focused.payout_amount ? ` Payout: ${formatCurrency(focused.payout_amount)}.` : ''}${focused.capital_allocation ? ` Capital: ${formatCurrency(focused.capital_allocation)}.` : ''}`.slice(0, 300)
            : baseDesc;
          const url = focused ? `${baseUrl}#cert-${focused.id}` : baseUrl;
          const img = focused ? getCertificateImageUrl(focused) : baseImg;
          return (
            <>
              <title>{title}</title>
              <meta name="description" content={desc} />
              <link rel="canonical" href={url} />
              <meta property="og:title" content={title} />
              <meta property="og:description" content={desc} />
              <meta property="og:url" content={url} />
              <meta property="og:type" content="article" />
              <meta property="og:image" content={img} />
              <meta property="og:image:width" content="1200" />
              <meta property="og:image:height" content="630" />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:title" content={title} />
              <meta name="twitter:description" content={desc} />
              <meta name="twitter:image" content={img} />
            </>
          );
        })()}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Funded Account Milestones & Trading Achievements",
            "description": "Complete collection of verified funded account milestones, payouts, and trading achievements across multiple prop firms.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/more-achievements" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Trading Achievements", "item": "https://truenorthtradr.com/more-achievements" }
            ]
          })}
        </script>
      </Helmet>
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <SystemStatusBar />
      <Navigation />
      
      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
          {/* Header — Blueprint Terminal */}
          <header className="mb-12 sm:mb-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// ACHIEVEMENT GALLERY</span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <Gem className="w-6 h-6 text-primary flex-shrink-0" />
              <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                All Trading <span className="metallic-accent">Achievements</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-primary mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl mb-6 font-body">
              Complete collection of verified trading achievements and performance metrics.
            </p>
            <Link to="/detailed-stats">
              <Button className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider px-6 py-2.5">
                <BarChart3 className="w-3.5 h-3.5 mr-2" />
                View Detailed Statistics
              </Button>
            </Link>
          </header>

          {/* Financial Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 mb-12">
            <Card className="metallic-surface shadow-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-5 h-5 metallic-icon" />
                </div>
                <div className="text-xl font-bold text-foreground mb-1">{certificates.filter(c => c.status !== 'under_process' && !(c.status === 'lost' && c.phase_type === 'challenge')).length}</div>
                <div className="text-xs text-muted-foreground">Achievements</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card border-amber-500/20">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-5 h-5 text-amber-500 metallic-icon" />
                </div>
                <div className="text-xl font-bold text-amber-500 mb-1">{underProcessCount}</div>
                <div className="text-xs text-muted-foreground">Under Process</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Banknote className="w-5 h-5 text-success metallic-icon" />
                </div>
                <div className="text-xl font-bold text-success mb-1">
                  {formatCurrency(activeCapital)}
                </div>
                <div className="text-xs text-muted-foreground">Active Capital</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card border-destructive/20">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-5 h-5 text-destructive metallic-icon" />
                </div>
                <div className="text-xl font-bold text-destructive mb-1">
                  {formatCurrency(lostCapital)}
                </div>
                <div className="text-xs text-muted-foreground">Lost Capital</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Flame className="w-5 h-5 text-primary metallic-icon" />
                </div>
                <div className="text-xl font-bold text-foreground mb-1">
                  {formatCurrency(totalPayouts)}
                </div>
                <div className="text-xs text-muted-foreground">Total Payouts</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card border-primary/20">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-5 h-5 text-primary metallic-icon" />
                </div>
                <div className="text-xl font-bold text-primary mb-1">
                  {formatCurrency(totalChallengeSpend)}
                </div>
                <div className="text-xs text-muted-foreground">Challenge Spend</div>
              </CardContent>
            </Card>
            
            <Card className="metallic-surface shadow-card border-success/20">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-5 h-5 text-success metallic-icon" />
                </div>
                <div className="text-xl font-bold text-success mb-1">
                  {formatCurrency(totalPayouts - totalChallengeSpend)}
                </div>
                <div className="text-xs text-muted-foreground">Net Profit</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search achievements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary metallic-surface"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary metallic-surface"
            >
              <option value="all">All Types</option>
              <option value="funding">Funding</option>
              <option value="payout">Payouts</option>
              <option value="lost_funded">Failed Funded</option>
              <option value="lost_challenge">Failed Challenges</option>
              <option value="under_process">Under Process</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary metallic-surface"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
            </select>
          </div>

          {/* All Certificates */}
          {certificates
            .filter((cert) => {
              // Failed challenges are still shown in the gallery, just not counted as achievements
              const matchesSearch = cert.file_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  (cert.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
              const matchesType = filterType === "all" || 
                                  (filterType === "lost_funded" ? (cert.status === "lost" && cert.phase_type === "funded") :
                                   filterType === "lost_challenge" ? (cert.status === "lost" && cert.phase_type === "challenge") :
                                   filterType === "under_process" ? cert.status === "under_process" :
                                   cert.certificate_type.toLowerCase() === filterType.toLowerCase());
              return matchesSearch && matchesType;
            })
            .sort((a, b) => {
              if (sortBy === "date-desc") {
                return new Date(b.uploaded_at).getTime() - new Date(a.uploaded_at).getTime();
              } else {
                return new Date(a.uploaded_at).getTime() - new Date(b.uploaded_at).getTime();
              }
            })
            .length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-12 h-12 text-muted-foreground metallic-icon" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No Achievements Found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Try adjusting your filters or search query.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {certificates
                .filter((cert) => {
                  const matchesSearch = cert.file_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                      (cert.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
                  const matchesType = filterType === "all" || 
                                      (filterType === "lost_funded" ? (cert.status === "lost" && cert.phase_type === "funded") :
                                       filterType === "lost_challenge" ? (cert.status === "lost" && cert.phase_type === "challenge") :
                                       filterType === "under_process" ? cert.status === "under_process" :
                                       cert.certificate_type.toLowerCase() === filterType.toLowerCase());
                  return matchesSearch && matchesType;
                })
                .sort((a, b) => {
                  if (sortBy === "date-desc") {
                    return new Date(b.uploaded_at).getTime() - new Date(a.uploaded_at).getTime();
                  } else {
                    return new Date(a.uploaded_at).getTime() - new Date(b.uploaded_at).getTime();
                  }
                })
                .map((certificate) => {
                  const isUnderProcess = certificate.status === 'under_process';
                  return (
                <Card id={`cert-${certificate.id}`} key={certificate.id} className={`metallic-surface shadow-card hover:shadow-elegant transition-all duration-300 group ${isUnderProcess ? 'border-amber-500/30' : ''} scroll-mt-24`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Certificate Image/Preview */}
                      <div className="lg:w-1/3">
                        <div className="relative">
                          <Link to={certificate.slug ? `/cert/${certificate.slug}` : "#"} className="cursor-pointer group block" onClick={(e) => { if (!certificate.slug) { e.preventDefault(); setViewingCertificate(certificate); } }}>
                                <img 
                                  src={getCertificateImageUrl(certificate)}
                                  alt={`${getCertificateTitle(certificate.file_name, certificate.certificate_type)} certificate`}
                                  className={`w-full h-48 lg:h-64 object-cover rounded-lg border ${isUnderProcess ? 'border-amber-500/30 opacity-80' : 'border-border'} group-hover:opacity-90 transition-opacity`}
                                  onError={(e) => {
                                    console.log('Image failed to load:', getCertificateImageUrl(certificate));
                                    e.currentTarget.src = '/lovable-uploads/8e0048d7-cfe7-49ed-84dd-a3a7049f0c77.webp';
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                  <div className="p-3 bg-background/90 rounded-full">
                                    <ExternalLink className="w-5 h-5" />
                                  </div>
                                </div>
                                {isUnderProcess && (
                                  <div className="absolute top-3 right-3">
                                    <Badge className="bg-amber-500/90 text-white border-amber-600">
                                      <Clock className="w-3 h-3 mr-1" />
                                      Under Process
                                    </Badge>
                                  </div>
                                )}
                              </Link>
                        </div>
                      </div>

                      {/* Certificate Details */}
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 ${isUnderProcess ? 'bg-amber-500/10' : 'bg-primary/10'} rounded-lg group-hover:bg-primary/20 transition-colors duration-300`}>
                            {getTypeIcon(certificate.certificate_type, certificate.status)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2 flex-wrap">
                              <h3 className="text-lg font-semibold text-foreground">
                                {certificate.slug ? (
                                  <Link to={`/cert/${certificate.slug}`} className="hover:text-primary">
                                    {getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                                  </Link>
                                ) : (
                                  getCertificateTitle(certificate.file_name, certificate.certificate_type)
                                )}
                              </h3>
                              <Badge className={getTypeColor(certificate.certificate_type)}>
                                {certificate.certificate_type.charAt(0).toUpperCase() + certificate.certificate_type.slice(1)}
                              </Badge>
                              <Badge className={getStatusColor(certificate.status)}>
                                {getStatusLabel(certificate.status)}
                              </Badge>
                            </div>
                            
                            {certificate.description && (
                              <p className="text-muted-foreground mb-4">{certificate.description}</p>
                            )}

                            {/* Financial Metrics */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              {certificate.capital_allocation && (
                                 <div className="p-3 bg-muted/30 rounded-lg metallic-surface">
                                   <div className="text-sm text-muted-foreground">Capital Allocation</div>
                                    <div className="text-lg font-semibold text-foreground">
                                      {formatCurrency(certificate.capital_allocation)}
                                    </div>
                                 </div>
                              )}
                              {certificate.payout_amount && certificate.payout_amount > 0 && (
                                 <div className="p-3 bg-success/10 rounded-lg metallic-surface">
                                   <div className="text-sm text-muted-foreground">Payout Amount</div>
                                    <div className="text-lg font-semibold text-success">
                                      {formatCurrency(certificate.payout_amount)}
                                    </div>
                                 </div>
                              )}
                              {certificate.challenge_account_spend && certificate.challenge_account_spend > 0 && (
                                 <div className="p-3 bg-primary/10 rounded-lg metallic-surface">
                                   <div className="text-sm text-muted-foreground">Challenge Spend</div>
                                    <div className="text-lg font-semibold text-primary">
                                      {formatCurrency(certificate.challenge_account_spend)}
                                    </div>
                                 </div>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                              <Link
                                to={certificate.slug ? `/cert/${certificate.slug}` : "#"}
                                onClick={(e) => { if (!certificate.slug) { e.preventDefault(); setViewingCertificate(certificate); } }}
                                className="inline-flex items-center justify-center gap-2 h-9 px-3 border border-primary/40 bg-background hover:bg-primary/5 hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] rounded-none metallic-surface w-full"
                                aria-label="View certificate"
                              >
                                <ExternalLink className="w-3.5 h-3.5 metallic-icon" />
                                <span className="truncate">View</span>
                              </Link>
                              <button
                                type="button"
                                aria-label="Share certificate"
                                onClick={async () => {
                                  const shareUrl = certificate.slug
                                    ? `https://truenorthtradr.com/cert/${certificate.slug}`
                                    : `https://truenorthtradr.com/more-achievements#cert-${certificate.id}`;
                                  const title = getCertificateTitle(certificate.file_name, certificate.certificate_type);
                                  const shareText = `${title} — verified trading achievement on truenorthtradr`;
                                  if (navigator.share) {
                                    try {
                                      await navigator.share({ title, text: shareText, url: shareUrl });
                                      setSharedId(certificate.id);
                                      setTimeout(() => setSharedId(null), 2000);
                                      return;
                                    } catch (e) { /* user cancelled */ return; }
                                  }
                                  try {
                                    await navigator.clipboard.writeText(shareUrl);
                                    setSharedId(certificate.id);
                                    toast({ title: "Link shared", description: "Certificate link copied to clipboard." });
                                    setTimeout(() => setSharedId(null), 2000);
                                  } catch {
                                    toast({ title: "Share failed", description: "Unable to share link.", variant: "destructive" });
                                  }
                                }}
                                className="inline-flex items-center justify-center gap-2 h-9 px-3 border border-primary/40 bg-background hover:bg-primary/5 hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] rounded-none metallic-surface w-full"
                              >
                                {sharedId === certificate.id ? (
                                  <Check className="w-3.5 h-3.5 text-success" />
                                ) : (
                                  <Share2 className="w-3.5 h-3.5 metallic-icon" />
                                )}
                                <span className="truncate">{sharedId === certificate.id ? "Shared" : "Share"}</span>
                              </button>
                              <button
                                type="button"
                                aria-label="Copy certificate link"
                                onClick={async () => {
                                  const shareUrl = certificate.slug
                                    ? `https://truenorthtradr.com/cert/${certificate.slug}`
                                    : `https://truenorthtradr.com/more-achievements#cert-${certificate.id}`;
                                  try {
                                    await navigator.clipboard.writeText(shareUrl);
                                    setCopiedId(certificate.id);
                                    toast({ title: "Link copied", description: "Certificate link copied to clipboard." });
                                    setTimeout(() => setCopiedId(null), 2000);
                                  } catch {
                                    toast({ title: "Copy failed", description: "Unable to copy link.", variant: "destructive" });
                                  }
                                }}
                                className="inline-flex items-center justify-center gap-2 h-9 px-3 border border-primary/40 bg-background hover:bg-primary/5 hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] rounded-none metallic-surface w-full"
                              >
                                {copiedId === certificate.id ? (
                                  <Check className="w-3.5 h-3.5 text-success" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 metallic-icon" />
                                )}
                                <span className="truncate">{copiedId === certificate.id ? "Copied" : "Copy Link"}</span>
                              </button>
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4 metallic-icon" />
                                <span>{formatDate(certificate.uploaded_at)}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <FileText className="w-4 h-4 metallic-icon" />
                                <span>{certificate.file_name}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                  );
                })}
            </div>
          )}
        </div>
      </main>
      
      {/* Certificate Viewer */}
      <ResponsiveDialog 
        open={!!viewingCertificate} 
        onOpenChange={() => setViewingCertificate(null)} 
        className="w-[92vw] max-w-[92vw] sm:max-w-2xl md:max-w-4xl max-h-[85vh] p-2 sm:p-6"
        wrapperClassName="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none p-4 overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle className="text-sm sm:text-base">{viewingCertificate ? getCertificateTitle(viewingCertificate.file_name, viewingCertificate.certificate_type) : ''}</DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">Certificate Image</DialogDescription>
        </DialogHeader>
        {viewingCertificate && (
          <div className="flex items-center justify-center p-0 sm:p-4">
            <img 
              src={getCertificateImageUrl(viewingCertificate)}
              alt={viewingCertificate ? getCertificateTitle(viewingCertificate.file_name, viewingCertificate.certificate_type) : ''}
              className="w-full h-auto max-h-[45vh] sm:max-h-[70vh] object-contain rounded-lg"
            />
          </div>
        )}
      </ResponsiveDialog>

      <Footer />
      <MobileCommandDock />
    </div>
    </>
  );
}
