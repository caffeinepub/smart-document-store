import { type Document } from '../backend';
import { formatFileSize } from '../utils/fileHelpers';
import { useDocumentDownload } from '../hooks/useDocumentDownload';
import { Download, FileText, Loader2 } from 'lucide-react';

interface DocumentCardProps {
  document: Document;
}

export default function DocumentCard({ document }: DocumentCardProps) {
  const { downloadDocument, isDownloading } = useDocumentDownload();

  const handleDownload = () => {
    downloadDocument(document);
  };

  return (
    <div className="group relative rounded-lg border border-border bg-card hover:shadow-soft transition-all duration-200 overflow-hidden">
      <div className="p-5 space-y-4">
        {/* Icon and name */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <img
              src="/assets/generated/document-icon.dim_128x128.png"
              alt="Document"
              className="w-8 h-8 object-contain opacity-80"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {document.name}
            </h3>
            <p className="text-sm text-muted-foreground font-mono mt-1">
              {formatFileSize(Number(document.size))}
            </p>
          </div>
        </div>

        {/* Download button */}
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm shadow-xs hover:shadow-sm"
        >
          {isDownloading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Downloading...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download
            </>
          )}
        </button>
      </div>
    </div>
  );
}

