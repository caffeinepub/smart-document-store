import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useStorageMetrics() {
  const { actor, isFetching } = useActor();

  const usageQuery = useQuery<bigint>({
    queryKey: ['storage-usage'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getStorageUsage();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const capacityQuery = useQuery<bigint>({
    queryKey: ['storage-capacity'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getAvailableCapacity();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
  });

  const usage = usageQuery.data || BigInt(0);
  const capacity = capacityQuery.data || BigInt(0);
  const total = usage + capacity;
  const percentage = total > BigInt(0) ? (Number(usage) / Number(total)) * 100 : 0;

  return {
    usage,
    capacity,
    percentage,
    isLoading: usageQuery.isLoading || capacityQuery.isLoading,
    error: usageQuery.error || capacityQuery.error,
  };
}

