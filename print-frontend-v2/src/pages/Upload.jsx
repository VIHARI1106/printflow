import { useState } from "react";
import API from "@/api/axios";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import PdfPreview from "@/components/PdfPreview";
import { Eye, X } from "lucide-react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  function handleFileSelect(e) {
    const f = e.target.files[0];
    if (f && f.type === "application/pdf") {
      setFile(f);
    } else {
      toast({ title: "Error", description: "Only PDF files allowed" });
    }
  }

  async function uploadFile() {
    if (!file) {
      toast({ title: "Error", description: "Please select a PDF file" });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("shop_id", 1);

    try {
      await API.post("/orders", formData);
      toast({ title: "Success", description: "Uploaded successfully" });
      setFile(null);
    } catch (err) {
      toast({ title: "Error", description: "Upload failed" });
    }
  }

  return (
    <div className="flex justify-center">
      <Card className="w-[500px] dark:bg-gray-800">
        <CardHeader>
          <h2 className="text-xl font-semibold">Upload Print Document</h2>
        </CardHeader>

        <CardContent>
          
          {/* File Drop Area */}
          <div
            className="border-2 border-dashed dark:border-gray-600 p-10 text-center rounded-lg cursor-pointer"
            onClick={() => document.getElementById("fileInput").click()}
          >
            {!file ? (
              <p className="text-gray-500 dark:text-gray-300">
                Click to select a PDF
              </p>
            ) : (
              <div>
                <p className="text-green-500 font-semibold">{file.name}</p>
                <p className="text-sm text-gray-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>

                <div className="flex justify-center mt-4 gap-4">
                  
                  {/* Preview Button */}
                  <Button variant="outline" onClick={(e) => { e.stopPropagation(); setPreviewOpen(true); }}>
                    <Eye className="w-4 h-4 mr-2" /> Preview
                  </Button>

                  {/* Remove File */}
                  <Button variant="destructive" onClick={(e) => { e.stopPropagation(); setFile(null); }}>
                    <X className="w-4 h-4 mr-2" /> Remove
                  </Button>

                </div>
              </div>
            )}
          </div>

          <input
            id="fileInput"
            type="file"
            className="hidden"
            accept="application/pdf"
            onChange={handleFileSelect}
          />

          {/* Upload Button */}
          <Button className="w-full mt-4" onClick={uploadFile}>
            Upload
          </Button>
        </CardContent>
      </Card>

      {/* PDF Preview Modal */}
      {file && (
        <PdfPreview open={previewOpen} setOpen={setPreviewOpen} file={file} />
      )}
    </div>
  );
}
