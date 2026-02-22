import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ExternalBlob } from '../backend';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export function useDocumentUpload() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error('Actor not initialized');

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        throw new Error('File size exceeds 10MB limit');
      }

      // Read file as bytes
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      // Create ExternalBlob with progress tracking
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(Math.round(percentage));
      });

      // Generate unique ID
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Upload to backend
      await actor.addDocument(id, blob, file.name, BigInt(file.size));

      return { id, name: file.name };
    },
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      queryClient.invalidateQueries({ queryKey: ['storage-usage'] });
      queryClient.invalidateQueries({ queryKey: ['storage-capacity'] });
    },
    onError: (err: Error) => {
      setError(err.message || 'Upload failed');
    },
  });

  const selectFile = (file: File) => {
    setSelectedFile(file);
    setError(null);
    setUploadProgress(0);
  };

  const uploadFile = () => {
    if (!selectedFile) return;
    setError(null);
    uploadMutation.mutate(selectedFile);
  };

  const reset = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setError(null);
    uploadMutation.reset();
  };

  return {
    selectedFile,
    uploadProgress,
    isUploading: uploadMutation.isPending,
    uploadSuccess: uploadMutation.isSuccess,
    error,
    selectFile,
    uploadFile,
    reset,
  };
}

