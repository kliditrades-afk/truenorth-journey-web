import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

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
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = async (
    file: File,
    type: "funding" | "payout",
    description: string
  ) => {
    setIsUploading(true);
    try {
      // For demo purposes, we'll simulate upload without auth
      // In a real app, users would need to be authenticated
      const mockUserId = "00000000-0000-0000-0000-000000000000";
      
      const bucketName = type === "funding" ? "funding-certificates" : "payout-certificates";
      const fileName = `${mockUserId}/${Date.now()}-${file.name}`;

      // Upload file to storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Save certificate record to database
      const { data: certData, error: certError } = await supabase
        .from("certificates")
        .insert({
          user_id: mockUserId,
          certificate_type: type,
          file_name: file.name,
          file_path: uploadData.path,
          file_size: file.size,
          description: description,
        })
        .select()
        .single();

      if (certError) throw certError;

      // Update local state
      const newCert = certData as Certificate;
      if (type === "funding") {
        setFundingCertificates(prev => [...prev, newCert]);
      } else {
        setPayoutCertificates(prev => [...prev, newCert]);
      }

      toast({
        title: "Certificate uploaded successfully",
        description: `${type} certificate has been added to your collection.`,
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your certificate. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const CertificateUpload = ({
    title,
    type,
    description,
  }: {
    title: string;
    type: "funding" | "payout";
    description: string;
  }) => {
    const [file, setFile] = useState<File | null>(null);
    const [certDescription, setCertDescription] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (file) {
        await handleFileUpload(file, type, certDescription);
        setFile(null);
        setCertDescription("");
      }
    };

    return (
      <Card className="bg-card/50 backdrop-blur-sm border-border/20">
        <CardHeader>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            {title}
          </CardTitle>
          <p className="text-muted-foreground">{description}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor={`file-${type}`}>Upload Certificate</Label>
              <Input
                id={`file-${type}`}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor={`description-${type}`}>Description (Optional)</Label>
              <Textarea
                id={`description-${type}`}
                placeholder="Add a description for this certificate..."
                value={certDescription}
                onChange={(e) => setCertDescription(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button
              type="submit"
              disabled={!file || isUploading}
              className="w-full"
            >
              <Upload className="w-4 h-4 mr-2" />
              {isUploading ? "Uploading..." : "Upload Certificate"}
            </Button>
          </form>
        </CardContent>
      </Card>
    );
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
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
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
              Upload and manage your trading certificates. Keep track of your funding 
              certificates and payout achievements in one secure location.
            </p>
          </div>

          {/* Upload Sections */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <CertificateUpload
              title="Funding Certificates"
              type="funding"
              description="Upload certificates from prop firms showing your funded accounts and trading permissions."
            />
            
            <CertificateUpload
              title="Payout Certificates"
              type="payout"
              description="Upload certificates and screenshots of successful payouts from your trading activities."
            />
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