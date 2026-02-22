import { useState } from 'react';
import { type Document } from '../backend';
import { triggerDownload } from '../utils/fileHelpers';

export function useDocumentDownload() {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadDocument = async (document: Document) => {
    try {
      setIsDownloading(true);

      // Get bytes from ExternalBlob
      const bytes = await document.blob.getBytes();

      // Trigger download
      triggerDownload(bytes, document.name);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return {
    downloadDocument,
    isDownloading,
  };
}

