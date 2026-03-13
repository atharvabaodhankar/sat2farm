import { useQuery } from '@tanstack/react-query';
import { weatherApi } from '../services/api/weatherApi';
import { useFarmStore } from '../store/farmStore';

export const useWeatherData = () => {
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);

  const { data: weatherData, isLoading, error, refetch } = useQuery({
    queryKey: ['weather', selectedFarmId],
    queryFn: () => weatherApi.getWeatherData(selectedFarmId!),
    enabled: !!selectedFarmId,
    staleTime: 1000 * 60 * 15, // 15 minutes cache TTL
  });

  return {
    weatherData,
    isLoading,
    error,
    refetch,
    selectedFarmId,
  };
};
