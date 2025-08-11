import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Check, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CertificateUploadProps {
  onUploadSuccess: () => void;
}

export const CertificateUpload = ({ onUploadSuccess }: CertificateUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [certificateType, setCertificateType] = useState<string>("");
  const [description, setDescription] = useState("");
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      // Enhanced security validation
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      const maxSizeInMB = 10;
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      
      if (!allowedTypes.includes(selectedFile.type)) {
        toast({
          title: "Invalid file type",
          description: "Please select a valid image file (JPEG, PNG, WebP only)",
          variant: "destructive",
        });
        return;
      }
      
      if (selectedFile.size > maxSizeInBytes) {
        toast({
          title: "File too large",
          description: `Please select a file smaller than ${maxSizeInMB}MB`,
          variant: "destructive",
        });
        return;
      }
      
      // Sanitize filename
      const sanitizedName = selectedFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const sanitizedFile = new File([selectedFile], sanitizedName, { type: selectedFile.type });
      setFile(sanitizedFile);
    }
  };

  const handleUpload = async () => {
    toast({
      title: "Upload Disabled",
      description: "Direct uploads are disabled for security. Certificates are managed via admin dashboard.",
      variant: "destructive",
    });
  };

  return (
    <Card className="bg-gradient-card shadow-card opacity-75">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Upload Disabled for Security
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <p className="text-sm text-muted-foreground">
            For security reasons, certificate uploads are managed through the admin dashboard. 
            This ensures data integrity and prevents unauthorized uploads to the achievements showcase.
          </p>
        </div>

        <div>
          <Label htmlFor="certificate-type">Certificate Type</Label>
          <Select value={certificateType} onValueChange={setCertificateType} disabled>
            <SelectTrigger className="opacity-50">
              <SelectValue placeholder="Select certificate type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="funding">Funding Certificate</SelectItem>
              <SelectItem value="payout">Payout Certificate</SelectItem>
              <SelectItem value="achievement">General Achievement</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="file-upload">Certificate Image</Label>
          <Input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled
            className="opacity-50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
          />
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            placeholder="Add a description for your certificate..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            disabled
            className="opacity-50"
          />
        </div>

        <Button 
          onClick={handleUpload} 
          disabled={true}
          className="w-full opacity-50"
        >
          Upload Disabled
        </Button>
      </CardContent>
    </Card>
  );
};