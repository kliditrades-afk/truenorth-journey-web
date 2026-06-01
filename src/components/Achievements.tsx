import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Medal, ArrowUpFromLine, Banknote, Calendar, ExternalLink, ArrowRight, Crown, Clock, ChartSpline } from "lucide-react";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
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
  const [viewingCertificate, setViewingCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("uploaded_at", { ascending: true })
        .limit(6);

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
    if (status === "under_process") return Clock;
    switch (type) {
      case "funding": return Banknote;
      case "payout": return ArrowUpFromLine;
      default: return Medal;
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

  const getCertificateImageUrl = (certificate: Certificate) => {
    if (certificate.image_url) return certificate.image_url;
    if (certificate.file_path.includes("FOR TRADERS P1") || certificate.file_name.includes("FOR TRADERS P1")) {
      return "/lovable-uploads/8e0048d7-cfe7-49ed-84dd-a3a7049f0c77.webp";
    }
    const { data } = supabase.storage.from("certificates").getPublicUrl(certificate.file_path);
    return data.publicUrl;
  };

  const activeCertificates = certificates.filter(cert => cert.status === "active");
  const underProcessCertificates = certificates.filter(cert => cert.status === "under_process");
  const displayCertificates = [...activeCertificates, ...underProcessCertificates].slice(0, 3);
  const fundingCertificates = activeCertificates.filter(cert => cert.certificate_type === "funding");
  const payoutCertificates = activeCertificates.filter(cert => cert.certificate_type === "payout");

  if (loading) {
    return (
      <section id="achievements" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="h-8 bg-muted w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-muted w-96 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="achievements" className="py-20 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Funded Account Milestones</span>
          <h2 className="text-foreground mt-2 mb-4">
            Trading <span className="metallic-accent">Achievements</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary" />
        </div>

        {displayCertificates.length === 0 ? (
          <div className="text-center py-12 border border-border">
            <Medal className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-mono text-sm font-bold text-foreground mb-2">Collection Growing</h3>
            <p className="text-xs text-muted-foreground">New achievements are being added. Check back soon!</p>
          </div>
        ) : (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-border mb-12">
              <div className="p-6 border-r border-border">
                <Medal className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-3xl font-black text-foreground">{activeCertificates.length}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Verified</div>
              </div>
              <div className="p-6 border-r border-border">
                <Banknote className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-3xl font-black text-foreground">{fundingCertificates.length}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Funded</div>
              </div>
              <div className="p-6 border-r border-border">
                <ArrowUpFromLine className="w-6 h-6 text-primary mb-2" />
                <div className="font-mono text-3xl font-black text-foreground">{payoutCertificates.length}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Payouts</div>
              </div>
              {underProcessCertificates.length > 0 && (
                <div className="p-6">
                  <Clock className="w-6 h-6 text-warning mb-2" />
                  <div className="font-mono text-3xl font-black text-warning">{underProcessCertificates.length}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Pending</div>
                </div>
              )}
            </div>

            {/* Achievement Cards — vertical list anchored to dashed line */}
            <div className="border-l border-dashed border-[var(--blueprint-line)] pl-8 space-y-6 mb-12">
              {displayCertificates.map((certificate) => {
                const isUnderProcess = certificate.status === "under_process";
                const Icon = getCertificateIcon(certificate.certificate_type, certificate.status);
                
                return (
                  <div key={certificate.id} className="border border-border bg-card">
                    <div className="flex flex-col lg:flex-row">
                      <div className="cursor-pointer lg:w-1/3" onClick={() => setViewingCertificate(certificate)}>
                        <img 
                          src={getCertificateImageUrl(certificate)}
                          alt={getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                          className={`w-full h-48 lg:h-full object-cover ${isUnderProcess ? 'opacity-70' : ''}`}
                          loading="lazy"
                          onError={(e) => e.currentTarget.style.display = 'none'}
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="w-5 h-5 text-primary" />
                          <h3 className="font-mono text-sm font-bold text-foreground">
                            {getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                          </h3>
                          {isUnderProcess && (
                            <Badge className="bg-warning/10 text-warning border-warning/20 font-mono text-[10px]">Pending</Badge>
                          )}
                        </div>
                        {certificate.description && (
                          <p className="text-xs text-muted-foreground mb-3">{certificate.description}</p>
                        )}
                        <div className="flex flex-wrap gap-4 text-xs font-mono text-muted-foreground">
                          {certificate.capital_allocation && (
                            <span>Capital: <span className="text-foreground font-bold">${certificate.capital_allocation.toLocaleString()}</span></span>
                          )}
                          {certificate.payout_amount && (
                            <span>Payout: <span className="text-success font-bold">${certificate.payout_amount.toLocaleString()}</span></span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(certificate.uploaded_at)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* View More */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/more-achievements">
                <Button className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider px-6 py-4">
                  <Crown className="w-4 h-4 mr-2" />
                  View All Achievements
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/detailed-stats">
                <Button variant="outline" className="font-mono text-xs uppercase tracking-wider px-6 py-4 border border-border">
                  <ChartSpline className="w-4 h-4 mr-2" />
                  View Detailed Stats
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Certificate Viewer */}
      <ResponsiveDialog 
        open={!!viewingCertificate} 
        onOpenChange={() => setViewingCertificate(null)} 
        className="w-[92vw] max-w-[92vw] sm:max-w-2xl md:max-w-4xl max-h-[70vh] sm:max-h-[85vh] p-2 sm:p-6"
      >
        <DialogHeader>
          <DialogTitle className="text-sm sm:text-base font-mono">{viewingCertificate ? getCertificateTitle(viewingCertificate.file_name, viewingCertificate.certificate_type) : ''}</DialogTitle>
          <DialogDescription className="text-xs">Certificate Image</DialogDescription>
        </DialogHeader>
        {viewingCertificate && (
          <div className="flex items-center justify-center p-0 sm:p-4">
            <img 
              src={getCertificateImageUrl(viewingCertificate)}
              alt={viewingCertificate ? getCertificateTitle(viewingCertificate.file_name, viewingCertificate.certificate_type) : ''}
              className="w-full h-auto max-h-[45vh] sm:max-h-[70vh] object-contain"
            />
          </div>
        )}
      </ResponsiveDialog>
    </section>
  );
};
