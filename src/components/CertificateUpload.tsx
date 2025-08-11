import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Check } from "lucide-react";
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
      // Only allow image files
      if (!selectedFile.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file (PNG, JPG, etc.)",
          variant: "destructive",
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file || !certificateType) {
      toast({
        title: "Missing information",
        description: "Please select a file and certificate type",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      // Create file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${certificateType}/${fileName}`;

      // Upload file to storage
      const { error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Save certificate record to database
      const { error: dbError } = await supabase
        .from('certificates')
        .insert({
          user_id: '00000000-0000-0000-0000-000000000000', // Default user for now
          certificate_type: certificateType,
          file_name: file.name,
          file_path: filePath,
          file_size: file.size,
          description: description || null,
        });

      if (dbError) throw dbError;

      toast({
        title: "Certificate uploaded successfully",
        description: "Your certificate has been added to the achievements gallery",
      });

      // Reset form
      setFile(null);
      setCertificateType("");
      setDescription("");
      onUploadSuccess();

    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your certificate",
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
          <Upload className="w-5 h-5" />
          Upload Certificate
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
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-success" />
              {file.name}
            </div>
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

        <Button 
          onClick={handleUpload} 
          disabled={!file || !certificateType || uploading}
          className="w-full"
        >
          {uploading ? "Uploading..." : "Upload Certificate"}
        </Button>
      </CardContent>
    </Card>
  );
};