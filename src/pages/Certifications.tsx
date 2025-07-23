import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Certificate {
  id: string;
  file_name: string;
  file_path: string;
  description: string;
  uploaded_at: string;
  certificate_type: "funding" | "payout";
}

const Certifications = () => {
  const [fundingCertificates, setFundingCertificates] = useState<Certificate[]>([]);
  const [payoutCertificates, setPayoutCertificates] = useState<Certificate[]>([]);
  
  useEffect(() => {
    fetchCertificates();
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

      const funding = data.filter(cert => cert.certificate_type === "funding") as Certificate[];
      const payout = data.filter(cert => cert.certificate_type === "payout") as Certificate[];
      
      setFundingCertificates(funding);
      setPayoutCertificates(payout);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    }
  };

  const CertificateList = ({
    certificates,
    title,
  }: {
    certificates: Certificate[];
    title: string;
  }) => (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      {certificates.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">
          No certificates uploaded yet.
        </p>
      ) : (
        <div className="grid gap-4">
          {certificates.map((cert) => (
            <Card key={cert.id} className="bg-card/30 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-8 h-8 text-primary" />
                    <div>
                      <h4 className="font-medium">{cert.file_name}</h4>
                      {cert.description && (
                        <p className="text-sm text-muted-foreground">
                          {cert.description}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        Uploaded: {new Date(cert.uploaded_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
                Certifications & Achievements
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View my trading certificates and achievements. This collection showcases 
              funding certificates and payout achievements from my trading activities.
            </p>
          </div>

          {/* Certificate Lists */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <CertificateList
                  certificates={fundingCertificates}
                  title="Your Funding Certificates"
                />
              </div>
              
              <div>
                <CertificateList
                  certificates={payoutCertificates}
                  title="Your Payout Certificates"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Certifications;