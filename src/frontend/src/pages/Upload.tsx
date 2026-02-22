import DocumentUpload from '../components/DocumentUpload';
import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

export default function Upload() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-in">
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Documents
        </Link>
      </div>
      
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Upload Document</h1>
        <p className="text-muted-foreground">
          Upload your documents securely. Maximum file size: 10MB
        </p>
      </div>

      <DocumentUpload />
    </div>
  );
}

