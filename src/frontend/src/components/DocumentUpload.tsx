import { useDocumentUpload } from '../hooks/useDocumentUpload';
import { Upload, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export default function DocumentUpload() {
  const navigate = useNavigate();
  const {
    selectedFile,
    uploadProgress,
    isUploading,
    uploadSuccess,
    error,
    selectFile,
    uploadFile,
    reset,
  } = useDocumentUpload();

  useEffect(() => {
    if (uploadSuccess) {
      const timer = setTimeout(() => {
        navigate({ to: '/' });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [uploadSuccess, navigate]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      selectFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      selectFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6">
      {/* Upload area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          selectedFile
            ? 'border-accent bg-accent/5'
            : 'border-border hover:border-accent/50 hover:bg-accent/5'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleFileSelect}
          disabled={isUploading || uploadSuccess}
        />

        {!selectedFile ? (
          <label htmlFor="file-upload" className="cursor-pointer block">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
              <Upload className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Drop your file here or click to browse
            </h3>
            <p className="text-sm text-muted-foreground">
              Maximum file size: 10MB
            </p>
          </label>
        ) : (
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
              <FileText className="w-8 h-8 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {selectedFile.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            {!isUploading && !uploadSuccess && (
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
                Remove file
              </button>
            )}
          </div>
        )}
      </div>

      {/* Upload progress */}
      {isUploading && (
        <div className="space-y-3 p-6 rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Uploading...</span>
            <span className="font-mono font-semibold text-foreground">
              {uploadProgress}%
            </span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-300 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Success message */}
      {uploadSuccess && (
        <div className="flex items-start gap-3 p-4 rounded-lg border border-success/30 bg-success/10 text-success animate-slide-in">
          <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold mb-1">Upload Successful!</p>
            <p className="opacity-90">
              Your document has been uploaded. Redirecting to documents...
            </p>
          </div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-lg border border-destructive/30 bg-destructive/10 text-destructive animate-slide-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm flex-1">
            <p className="font-semibold mb-1">Upload Failed</p>
            <p className="opacity-90">{error}</p>
          </div>
          <button
            onClick={reset}
            className="text-destructive hover:text-destructive/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Upload button */}
      {selectedFile && !isUploading && !uploadSuccess && (
        <button
          onClick={uploadFile}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-semibold shadow-sm hover:shadow-md"
        >
          <Upload className="w-5 h-5" />
          Upload Document
        </button>
      )}
    </div>
  );
}

