import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, DollarSign, CheckCircle, Star, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Certificate {
  id: string;
  certificate_type: string;
  file_name: string;
  file_path: string;
  description: string | null;
  uploaded_at: string;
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
        .from('certificates')
        .select('*')
        .order('uploaded_at', { ascending: false });

      if (error) {
        console.error('Error fetching certificates:', error);
        return;
      }

      setCertificates(data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCertificateIcon = (type: string) => {
    if (type === 'funding') {
      return <Trophy className="w-6 h-6" />;
    } else if (type === 'payout') {
      return <DollarSign className="w-6 h-6" />;
    }
    return <FileText className="w-6 h-6" />;
  };

  const getCertificateTitle = (fileName: string, type: string) => {
    // Extract meaningful title from filename or use type
    const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
    return nameWithoutExtension.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = () => {
    return "bg-success text-success-foreground";
  };

  const getTypeIcon = (type: string) => {
    return type === "payout" ? 
      <DollarSign className="w-4 h-4" /> : 
      <Award className="w-4 h-4" />;
  };

  // Calculate summary stats
  const fundingCertificates = certificates.filter(cert => cert.certificate_type === 'funding');
  const payoutCertificates = certificates.filter(cert => cert.certificate_type === 'payout');
  const totalCertificates = certificates.length;

  if (loading) {
    return (
      <section id="achievements" className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="text-xl text-muted-foreground">Loading certificates...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Certifications & Achievements</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Proven Track Record
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Official certifications and payout records from leading prop trading firms, 
            demonstrating consistent profitability and risk management excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.length > 0 ? (
            certificates.map((cert, index) => (
              <Card 
                key={cert.id} 
                className="group relative bg-gradient-to-br from-card to-card/50 border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-purple overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      {getCertificateIcon(cert.certificate_type)}
                    </div>
                    <Badge className={`${getStatusColor()} text-xs font-medium`}>
                      Uploaded
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {getCertificateTitle(cert.file_name, cert.certificate_type)}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {getTypeIcon(cert.certificate_type)}
                    <span className="capitalize">{cert.certificate_type} Certificate</span>
                    <span>•</span>
                    <span>{formatDate(cert.uploaded_at)}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <p className="text-sm text-muted-foreground mb-4">
                    {cert.description || `${cert.certificate_type} certificate successfully uploaded`}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary capitalize">{cert.certificate_type}</span>
                    <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Certificates Yet</h3>
              <p className="text-muted-foreground mb-4">Upload your first certificate to see it displayed here.</p>
              <a 
                href="/certifications" 
                className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                Upload Certificates
              </a>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">{totalCertificates}</div>
            <div className="text-sm text-muted-foreground">Total Certificates</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-success/10 to-success/5 border border-success/20">
            <div className="text-3xl font-bold text-success mb-2">{payoutCertificates.length}</div>
            <div className="text-sm text-muted-foreground">Payout Certificates</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
            <div className="text-3xl font-bold text-foreground mb-2">{fundingCertificates.length}</div>
            <div className="text-sm text-muted-foreground">Funding Certificates</div>
          </div>
        </div>
      </div>
    </section>
  );
};