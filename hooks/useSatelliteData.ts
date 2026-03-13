import { useQuery } from '@tanstack/react-query';
import { satelliteApi } from '../services/api/satelliteApi';
import { useFarmStore } from '../store/farmStore';

export const useSatelliteData = () => {
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);

  const { data: latestData, isLoading, error, refetch } = useQuery({
    queryKey: ['satellite', selectedFarmId],
    queryFn: () => satelliteApi.getLatestData(selectedFarmId!),
    enabled: !!selectedFarmId,
    staleTime: 1000 * 60 * 30, // 30 minutes cache TTL
  });

  return {
    latestData,
    isLoading,
    error,
    refetch,
    selectedFarmId,
  };
};
