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
  const [capitalAllocation, setCapitalAllocation] = useState("");
  const [payoutAmount, setPayoutAmount] = useState("");
  const [challengeSpend, setChallengeSpend] = useState("");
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
    if (!file || !certificateType) {
      toast({
        title: "Missing Information",
        description: "Please select a file and certificate type",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${certificateType}/${fileName}`;

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('certificates')
        .getPublicUrl(filePath);

      // Check authentication first
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        throw new Error('Authentication required to upload certificates');
      }

      // Save certificate record to database with authenticated user
      const { error: dbError } = await supabase
        .from('certificates')
        .insert({
          file_name: file.name,
          file_path: filePath,
          file_size: file.size,
          certificate_type: certificateType,
          description: description || null,
          image_url: urlData.publicUrl,
          user_id: user.id,
          capital_allocation: capitalAllocation ? parseFloat(capitalAllocation) : null,
          payout_amount: payoutAmount ? parseFloat(payoutAmount) : null,
          challenge_account_spend: challengeSpend ? parseFloat(challengeSpend) : null,
        });

      if (dbError) {
        throw dbError;
      }

      toast({
        title: "Upload Successful",
        description: "Your certificate has been uploaded successfully!",
      });

      // Reset form
      setFile(null);
      setCertificateType("");
      setDescription("");
      setCapitalAllocation("");
      setPayoutAmount("");
      setChallengeSpend("");
      
      // Reset file input
      const fileInput = document.getElementById('file-upload') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }

      onUploadSuccess();

    } catch (error) {
      // Log sanitized error info without exposing sensitive details
      console.error('Upload error occurred');
      
      const errorMessage = error instanceof Error 
        ? (error.message.includes('Authentication required') 
          ? error.message 
          : "Upload failed. Please try again.")
        : "An error occurred during upload";
        
      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5 text-primary" />
          Upload Achievement Certificate
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">

        <div>
          <Label htmlFor="certificate-type">Certificate Type</Label>
          <Select value={certificateType} onValueChange={setCertificateType}>
            <SelectTrigger>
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
            className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
          />
          {file && (
            <p className="text-sm text-muted-foreground mt-2">
              Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            placeholder="Add a description for your certificate..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="capital-allocation">Capital Allocation (USD)</Label>
            <Input
              id="capital-allocation"
              type="number"
              placeholder="50000"
              value={capitalAllocation}
              onChange={(e) => setCapitalAllocation(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="payout-amount">Payout Amount (USD)</Label>
            <Input
              id="payout-amount"
              type="number"
              placeholder="5000"
              value={payoutAmount}
              onChange={(e) => setPayoutAmount(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="challenge-spend">Challenge Account Spend (USD)</Label>
            <Input
              id="challenge-spend"
              type="number"
              placeholder="500"
              value={challengeSpend}
              onChange={(e) => setChallengeSpend(e.target.value)}
            />
          </div>
        </div>

        <Button 
          onClick={handleUpload} 
          disabled={uploading || !file || !certificateType}
          className="w-full"
        >
          {uploading ? (
            <>
              <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin mr-2" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Upload Certificate
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};