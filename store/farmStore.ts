import { create } from 'zustand';
import { Farm } from '../types/farm.types';

interface FarmState {
  farms: Farm[];
  selectedFarmId: string | null;
  addFarm: (farm: Farm) => void;
  removeFarm: (farmId: string) => void;
  selectFarm: (farmId: string) => void;
  setFarms: (farms: Farm[]) => void;
}

export const useFarmStore = create<FarmState>((set) => ({
  farms: [],
  selectedFarmId: null,
  
  addFarm: (farm) => 
    set((state) => ({ farms: [...state.farms, farm], selectedFarmId: farm.farmId })),
    
  removeFarm: (farmId) =>
    set((state) => ({ 
      farms: state.farms.filter((f) => f.farmId !== farmId),
      selectedFarmId: state.selectedFarmId === farmId ? null : state.selectedFarmId
    })),
    
  selectFarm: (farmId) => set({ selectedFarmId: farmId }),
  
  setFarms: (farms) => set({ farms }),
}));
