import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Award, TrendingUp, DollarSign, Calendar, FileText, Target, ExternalLink, ArrowRight, Trophy, Zap, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import tradingChartBg from "@/assets/trading-chart-bg.jpg";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/use-scroll-animation";

interface Certificate {
  id: string;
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
}

export const Achievements = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("uploaded_at", { ascending: true })
        .limit(6); // Fetch more to account for filtering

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

  const getCertificateIcon = (type: string, status?: string) => {
    if (status === "under_process") {
      return Clock;
    }
    switch (type) {
      case "funding":
        return DollarSign;
      case "payout":
        return TrendingUp;
      default:
        return Award;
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
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const getCertificateImageUrl = (certificate: Certificate) => {
    if (certificate.image_url) {
      return certificate.image_url;
    }
    
    if (certificate.file_path.includes("FOR TRADERS P1") || certificate.file_name.includes("FOR TRADERS P1")) {
      return "/lovable-uploads/8e0048d7-cfe7-49ed-84dd-a3a7049f0c77.png";
    }
    
    const { data } = supabase.storage.from("certificates").getPublicUrl(certificate.file_path);
    return data.publicUrl;
  };

  // Only count active certificates as achievements
  const activeCertificates = certificates.filter(cert => cert.status === "active");
  const underProcessCertificates = certificates.filter(cert => cert.status === "under_process");
  
  // For display, show active first (as achievements), then under_process (pending)
  const displayCertificates = [...activeCertificates, ...underProcessCertificates].slice(0, 3);
  
  const fundingCertificates = activeCertificates.filter(cert => cert.certificate_type === "funding");
  const payoutCertificates = activeCertificates.filter(cert => cert.certificate_type === "payout");

  if (loading) {
    return (
      <section id="achievements" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="achievements" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'var(--pattern-grid)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Trading Chart Background - Desktop Only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage: `url(${tradingChartBg})`,
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Mobile: remove heavy background pattern */}
      <style>{`
        @media (max-width: 767px) {
          #achievements .absolute.inset-0.opacity-20 { display: none !important; }
          #achievements .interactive-card { transform: none !important; transition: none !important; }
          #achievements .interactive-card::before { display: none !important; }
          #achievements .interactive-card:hover { transform: none !important; }
          #achievements .group-hover\\:scale-110 { transform: none !important; }
          #achievements img { content-visibility: auto; }
        }
      `}</style>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">

          <Badge variant="secondary" className="mb-4 glass-morphism border border-primary/30">Funded Account Milestones</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated collection of verified milestones and achievements
          </p>
        </div>

        {displayCertificates.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 glass-morphism rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/20">
              <Award className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Collection Growing</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              New achievements are being added. Check back soon!
            </p>
          </div>
        ) : (
          <>
            {/* Summary Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>

              {/* Large summary card */}
              <div className="md:col-span-7 group relative glass-morphism rounded-3xl p-8 md:interactive-card border border-primary/20 overflow-hidden">
                <div className="relative z-10">
                  <Award className="w-14 h-14 text-primary mb-6 group-hover:scale-110 transition-transform" />
                  <div className="text-6xl font-black text-foreground mb-4 group-hover:text-primary transition-colors">
                    {activeCertificates.length}
                  </div>
                  <div className="text-lg text-muted-foreground font-semibold mb-2">Verified Achievements</div>
                  <div className="text-sm text-muted-foreground/70">Documented trading milestones</div>
                </div>
              </div>

              {/* Medium cards */}
              <div className="md:col-span-5 space-y-4">
                <div className="group relative glass-morphism rounded-2xl p-6 md:interactive-card border border-success/20 overflow-hidden">
                  <div className="relative z-10 flex items-center gap-4">
                    <DollarSign className="w-12 h-12 text-success group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="text-3xl font-bold text-foreground">{fundingCertificates.length}</div>
                      <div className="text-sm text-muted-foreground">Funding Milestones</div>
                    </div>
                  </div>
                </div>

                <div className="group relative glass-morphism rounded-2xl p-6 md:interactive-card border border-accent/20 overflow-hidden">
                  <div className="relative z-10 flex items-center gap-4">
                    <TrendingUp className="w-12 h-12 text-accent group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="text-3xl font-bold text-foreground">{payoutCertificates.length}</div>
                      <div className="text-sm text-muted-foreground">Payout Records</div>
                    </div>
                  </div>
                </div>

                {/* Under Process Counter */}
                {underProcessCertificates.length > 0 && (
                  <div className="group relative glass-morphism rounded-2xl p-6 md:interactive-card border border-amber-500/20 overflow-hidden">
                    <div className="relative z-10 flex items-center gap-4">
                      <Clock className="w-12 h-12 text-amber-500 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="text-3xl font-bold text-foreground">{underProcessCertificates.length}</div>
                        <div className="text-sm text-muted-foreground">Under Process</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Achievement Cards Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {displayCertificates.map((certificate, index) => {
                const isUnderProcess = certificate.status === "under_process";
                const Icon = getCertificateIcon(certificate.certificate_type, certificate.status);
                const borderColor = isUnderProcess ? "border-amber-500/30" : "border-primary/10";
                
                return (
                  <div 
                    key={certificate.id} 
                    className={`group relative glass-morphism rounded-3xl p-6 md:interactive-card ${borderColor} overflow-hidden animate-fade-in ${index === 0 ? 'lg:col-span-2' : ''}`}
                    style={{ animationDelay: `${200 + index * 150}ms` }}
                  >
                    <div className={`relative z-10 ${index === 0 ? 'flex flex-col lg:flex-row gap-6' : ''}`}>
                      {/* Certificate Image */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <div className={`cursor-pointer ${index === 0 ? 'lg:w-1/2' : ''}`}>
                            <div className="relative group/img">
                              <img 
                                src={getCertificateImageUrl(certificate)}
                                alt={getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                                className={`w-full h-64 object-cover rounded-2xl border ${isUnderProcess ? 'border-amber-500/30 opacity-80' : 'border-primary/20'} group-hover/img:opacity-90 transition-opacity`}
                                loading="lazy"
                                onError={(e) => e.currentTarget.style.display = 'none'}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-2xl opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="p-3 glass-morphism rounded-full border border-primary/30">
                                  <ExternalLink className="w-6 h-6 text-primary" />
                                </div>
                              </div>
                              {/* Under Process Overlay Badge */}
                              {isUnderProcess && (
                                <div className="absolute top-3 right-3">
                                  <Badge className="bg-amber-500/90 text-white border-amber-600">
                                    <Clock className="w-3 h-3 mr-1" />
                                    Under Process
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-5xl max-h-[95vh] p-4 overflow-auto">
                          <DialogHeader>
                            <DialogTitle>{getCertificateTitle(certificate.file_name, certificate.certificate_type)}</DialogTitle>
                            <DialogDescription>Certificate Image</DialogDescription>
                          </DialogHeader>
                          <div className="flex items-center justify-center p-4">
                            <img 
                              src={getCertificateImageUrl(certificate)}
                              alt={getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                              className="w-full h-auto object-contain rounded-lg"
                              loading="lazy"
                            />
                          </div>
                        </DialogContent>
                      </Dialog>

                      {/* Certificate Details */}
                      <div className={`${index === 0 ? 'lg:w-1/2' : ''} mt-4 ${index === 0 ? 'lg:mt-0' : ''}`}>
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`p-3 glass-morphism rounded-xl border ${isUnderProcess ? 'border-amber-500/30' : 'border-primary/20'} group-hover:bg-primary/10 transition-colors`}>
                            <Icon className={`w-6 h-6 ${isUnderProcess ? 'text-amber-500' : 'text-primary'}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                            </h3>
                            <Badge className={isUnderProcess 
                              ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                              : "bg-success/10 text-success border-success/20"
                            }>
                              {isUnderProcess 
                                ? "Under Process" 
                                : certificate.certificate_type.charAt(0).toUpperCase() + certificate.certificate_type.slice(1)
                              }
                            </Badge>
                          </div>
                        </div>

                        {certificate.description && (
                          <p className="text-muted-foreground mb-4">{certificate.description}</p>
                        )}

                        <div className="space-y-3 mb-4">
                          {certificate.capital_allocation && (
                            <div className="flex items-center gap-2 text-sm">
                              <DollarSign className="w-4 h-4 text-success" />
                              <span className="text-muted-foreground">Capital:</span>
                              <span className="font-semibold text-foreground">
                                ${certificate.capital_allocation.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {certificate.payout_amount && (
                            <div className="flex items-center gap-2 text-sm">
                              <TrendingUp className="w-4 h-4 text-accent" />
                              <span className="text-muted-foreground">Payout:</span>
                              <span className="font-semibold text-foreground">
                                ${certificate.payout_amount.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {certificate.challenge_account_spend && (
                            <div className="flex items-center gap-2 text-sm">
                              <Target className="w-4 h-4 text-primary" />
                              <span className="text-muted-foreground">Challenge Spend:</span>
                              <span className="font-semibold text-foreground">
                                ${certificate.challenge_account_spend.toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(certificate.uploaded_at)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* View More Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/more-achievements">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-2xl">
                  <Award className="w-5 h-5 mr-2" />
                  View All Achievements
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/detailed-stats">
                <Button variant="outline" className="px-8 py-6 text-lg rounded-2xl border-primary/30 hover:bg-primary/10 hover:border-primary/50">
                  <Zap className="w-5 h-5 mr-2 text-primary" />
                  Detailed Stats
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
