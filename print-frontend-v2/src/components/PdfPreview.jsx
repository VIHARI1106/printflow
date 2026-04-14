import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Document, Page } from "react-pdf";

export default function PdfPreview({ open, setOpen, file }) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto dark:bg-gray-900">
        <DialogHeader>
          <DialogTitle className="text-center">
            PDF Preview
          </DialogTitle>
        </DialogHeader>

        <div className="flex justify-center p-4">
          <Document file={file}>
            <Page pageNumber={1} width={600} />
          </Document>
        </div>
      </DialogContent>
    </Dialog>
  );
}
