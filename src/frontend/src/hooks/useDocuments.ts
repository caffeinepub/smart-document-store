import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type Document } from '../backend';

export function useDocuments() {
  const { actor, isFetching } = useActor();

  const query = useQuery<Document[]>({
    queryKey: ['documents'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDocuments();
    },
    enabled: !!actor && !isFetching,
  });

  return {
    documents: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}

