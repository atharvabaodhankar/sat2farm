import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { farmApi } from '../services/api/farmApi';
import { useFarmStore } from '../store/farmStore';
import { CreateFarmRequest } from '../types/farm.types';

export const useFarmData = () => {
  const setFarms = useFarmStore((state) => state.setFarms);
  const addFarmToStore = useFarmStore((state) => state.addFarm);
  const queryClient = useQueryClient();

  const { data: farms, isLoading, error } = useQuery({
    queryKey: ['farms'],
    queryFn: async () => {
      const data = await farmApi.getFarms();
      setFarms(data);
      return data;
    },
  });

  const createFarmMutation = useMutation({
    mutationFn: (newFarm: CreateFarmRequest) => farmApi.createFarm(newFarm),
    onSuccess: (data) => {
      addFarmToStore(data);
      queryClient.invalidateQueries({ queryKey: ['farms'] });
    },
  });

  return {
    farms,
    isLoading,
    error,
    createFarm: createFarmMutation.mutateAsync,
    isCreating: createFarmMutation.isPending,
  };
};
