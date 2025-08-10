import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { Upload, Loader2 } from "lucide-react";

export const CertificateUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [certificateType, setCertificateType] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file || !certificateType) {
      toast({
        title: "Missing Information",
        description: "Please select a file and certificate type.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      // For testing, we'll use a mock user_id since auth isn't implemented
      const mockUserId = "00000000-0000-0000-0000-000000000000";
      
      // Create file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${certificateType}/${fileName}`;

      // Upload file to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from('certificates')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Save certificate metadata to database
      const { error: dbError } = await supabase
        .from('certificates')
        .insert({
          user_id: mockUserId,
          certificate_type: certificateType,
          file_name: file.name,
          file_path: filePath,
          description: description || null,
          file_size: file.size,
        });

      if (dbError) {
        throw dbError;
      }

      toast({
        title: "Upload Successful",
        description: "Certificate uploaded successfully!",
      });

      // Reset form
      setFile(null);
      setCertificateType("");
      setDescription("");
      const fileInput = document.getElementById('file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "An error occurred during upload.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          Test Certificate Upload
        </CardTitle>
        <CardDescription>
          Upload a certificate for testing purposes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <Label htmlFor="file-input">Select File</Label>
            <Input
              id="file-input"
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="certificate-type">Certificate Type</Label>
            <Select value={certificateType} onValueChange={setCertificateType}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select certificate type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="funding">Funding Certificate</SelectItem>
                <SelectItem value="payout">Payout Certificate</SelectItem>
                <SelectItem value="achievement">Achievement Certificate</SelectItem>
                <SelectItem value="training">Training Certificate</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the certificate..."
              className="mt-1"
              rows={3}
            />
          </div>

          <Button 
            type="submit" 
            disabled={uploading || !file || !certificateType}
            className="w-full"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload Certificate
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};