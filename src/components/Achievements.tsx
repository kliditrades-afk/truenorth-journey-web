import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Award, TrendingUp, DollarSign, Calendar, FileText, Target, ExternalLink, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from '@/contexts/AuthContext';
import AuthGuard from './AuthGuard';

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
}

export const Achievements = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchCertificates();
  }, [user]);

  const fetchCertificates = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .eq('user_id', user.id)
        .order("uploaded_at", { ascending: false })
        .limit(4);

      if (error) {
        console.error("Error fetching certificates:", error);
        return;
      }

      console.log("DEBUG: Fetched certificates data:", data);
      console.log("DEBUG: Number of certificates:", data?.length || 0);
      setCertificates(data || []);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCertificateIcon = (type: string) => {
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
    // Extract meaningful title from filename
    const cleanName = fileName
      .replace(/\.[^/.]+$/, "") // Remove file extension
      .replace(/[-_]/g, " ") // Replace hyphens and underscores with spaces
      .replace(/\b\w/g, (l) => l.toUpperCase()); // Capitalize first letter of each word
    
    return cleanName || `${type.charAt(0).toUpperCase() + type.slice(1)} Certificate`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const getStatusColor = () => {
    return "bg-success/10 text-success border-success/20";
  };

  const getTypeIcon = (type: string) => {
    const Icon = getCertificateIcon(type);
    return <Icon className="w-5 h-5" />;
  };

  const getCertificateImageUrl = (certificate: Certificate) => {
    console.log("DEBUG: Getting image URL for:", certificate);
    
    // Use image_url if available, otherwise fall back to storage
    if (certificate.image_url) {
      console.log("DEBUG: Using direct image URL:", certificate.image_url);
      return certificate.image_url;
    }
    
    // For FOR TRADERS P1 certificates, show the sample certificate
    if (certificate.file_path.includes("FOR TRADERS P1") || certificate.file_name.includes("FOR TRADERS P1")) {
      console.log("DEBUG: Using FOR TRADERS P1 sample image");
      return "/lovable-uploads/8e0048d7-cfe7-49ed-84dd-a3a7049f0c77.png";
    }
    
    const { data } = supabase.storage.from("certificates").getPublicUrl(certificate.file_path);
    console.log("DEBUG: Generated Supabase URL:", data.publicUrl);
    return data.publicUrl;
  };

  const isImageFile = (fileName: string) => {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    return imageExtensions.some(ext => fileName.toLowerCase().endsWith(ext));
  };

  const isPdfFile = (fileName: string) => {
    return fileName.toLowerCase().endsWith('.pdf');
  };

  // Calculate summary statistics
  const fundingCertificates = certificates.filter(cert => cert.certificate_type === "funding");
  const payoutCertificates = certificates.filter(cert => cert.certificate_type === "payout");

  if (loading) {
    return (
      <section id="achievements" className="py-20 bg-muted/30">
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
    <section id="achievements" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <AuthGuard message="Sign in to view your trading achievements and certificates.">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Achievement Gallery</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trading <span className="bg-gradient-primary bg-clip-text text-transparent">Achievements Museum</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated collection of my trading milestones and verified achievements in the financial markets
          </p>
        </div>

        {(() => {
          console.log("DEBUG: Rendering with certificates.length =", certificates.length);
          console.log("DEBUG: certificates array:", certificates);
          return certificates.length === 0;
        })() ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Museum Collection Growing</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              New achievements are being added to the collection. Check back soon to see the latest additions to the trading museum.
            </p>
          </div>
        ) : (
          <>
            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{certificates.length}</div>
                  <div className="text-sm text-muted-foreground">Verified Achievements</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-6 h-6 text-success" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{fundingCertificates.length}</div>
                  <div className="text-sm text-muted-foreground">Funding Milestones</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{payoutCertificates.length}</div>
                  <div className="text-sm text-muted-foreground">Payout Records</div>
                </CardContent>
              </Card>
            </div>

            {/* Achievement Gallery */}
            <div className="grid gap-6">
              {certificates.map((certificate) => (
                 <Card key={certificate.id} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 group">
                   <CardContent className="p-6">
                     <div className="flex flex-col lg:flex-row gap-6">
                        {/* Certificate Image/Preview */}
                         <div className="lg:w-1/3">
                           <div className="relative">
                             <Dialog>
                               <DialogTrigger asChild>
                                 <div className="cursor-pointer group">
                                    <img 
                                      src={getCertificateImageUrl(certificate)}
                                      alt={`${getCertificateTitle(certificate.file_name, certificate.certificate_type)} certificate`}
                                      className="w-full h-48 lg:h-64 object-cover rounded-lg border border-border group-hover:opacity-90 transition-opacity"
                                      onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                      }}
                                    />
                                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                     <div className="p-3 bg-background/90 rounded-full">
                                       <ExternalLink className="w-5 h-5" />
                                     </div>
                                   </div>
                                 </div>
                               </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[90vh] p-2">
                                  <DialogHeader>
                                    <DialogTitle>{getCertificateTitle(certificate.file_name, certificate.certificate_type)}</DialogTitle>
                                    <DialogDescription>Certificate Image</DialogDescription>
                                  </DialogHeader>
                                   <img 
                                     src={getCertificateImageUrl(certificate)}
                                     alt={`${getCertificateTitle(certificate.file_name, certificate.certificate_type)} certificate`}
                                     className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                                   />
                                </DialogContent>
                             </Dialog>
                           </div>
                        </div>

                       {/* Certificate Details */}
                       <div className="flex-1">
                         <div className="flex items-start space-x-4">
                           <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                             {getTypeIcon(certificate.certificate_type)}
                           </div>
                           <div className="flex-1">
                             <div className="flex items-center space-x-3 mb-2">
                               <h3 className="text-lg font-semibold text-foreground">
                                 {getCertificateTitle(certificate.file_name, certificate.certificate_type)}
                               </h3>
                               <Badge className={getStatusColor()}>
                                 {certificate.certificate_type.charAt(0).toUpperCase() + certificate.certificate_type.slice(1)}
                               </Badge>
                             </div>
                              {certificate.description && (
                                <p className="text-muted-foreground mb-4">{certificate.description}</p>
                              )}
                              
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" className="mb-4">
                                    <ExternalLink className="w-4 h-4 mr-2" />
                                    View Certificate
                                  </Button>
                                </DialogTrigger>
                                 <DialogContent className="max-w-4xl max-h-[90vh] p-2">
                                 <img 
                                   src={getCertificateImageUrl(certificate)}
                                   alt={`${getCertificateTitle(certificate.file_name, certificate.certificate_type)} certificate`}
                                     className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                                   />
                                 </DialogContent>
                              </Dialog>
                              
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{formatDate(certificate.uploaded_at)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <FileText className="w-4 h-4" />
                                  <span>{certificate.file_name}</span>
                                </div>
                              </div>
                           </div>
                         </div>
                       </div>
                     </div>
                   </CardContent>
                 </Card>
              ))}
            </div>

            {/* View More Button */}
            <div className="text-center mt-12">
              <Link to="/more-achievements">
                <Button className="bg-gradient-primary hover:bg-gradient-primary/90 text-white">
                  <Award className="w-4 h-4 mr-2" />
                  View All Achievements
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </>
        )}
        </AuthGuard>
      </div>
    </section>
  );
};