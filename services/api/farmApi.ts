import apiClient from './axiosClient';
import { Farm, CreateFarmRequest } from '../../types/farm.types';
import { ApiResponse } from '../../types/api.types';

export const farmApi = {
  getFarms: async (): Promise<Farm[]> => {
    // Mocking API for development
    // const response = await apiClient.get<ApiResponse<Farm[]>>('/farms');
    // return response.data.data;
    
    return [
      {
        farmId: 'f_123',
        name: 'North Field',
        cropType: 'Wheat',
        area: 12.5,
        createdAt: new Date().toISOString(),
        polygon: [
          { lat: 37.78825, lng: -122.4324 },
          { lat: 37.78925, lng: -122.4324 },
          { lat: 37.78925, lng: -122.4314 },
          { lat: 37.78825, lng: -122.4314 },
        ]
      }
    ];
  },

  createFarm: async (data: CreateFarmRequest): Promise<Farm> => {
    // const response = await apiClient.post<ApiResponse<Farm>>('/farms', data);
    // return response.data.data;
    
    return {
      farmId: `f_${Date.now()}`,
      name: data.name,
      cropType: data.cropType,
      polygon: data.polygon,
      area: 5.2, // mock calculated area
      createdAt: new Date().toISOString(),
    };
  },
  
  deleteFarm: async (farmId: string): Promise<void> => {
    // await apiClient.delete(`/farms/${farmId}`);
    return;
  }
};
