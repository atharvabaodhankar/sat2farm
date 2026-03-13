import { SatelliteData, HistoryEntry } from '../../types/satellite.types';
import apiClient from './axiosClient';

export const satelliteApi = {
  getLatestData: async (farmId: string): Promise<SatelliteData> => {
    // Mocking API call for now
    // const response = await apiClient.get(`/satellite/${farmId}`);
    // return response.data.data;

    return {
      farmId,
      ndvi: 0.65, // Healthy mock value
      evi: 0.55,
      lai: 2.1,
      cloudCover: 12,
      timestamp: new Date().toISOString(),
    };
  },

  getHistory: async (farmId: string, fromDate: string, toDate: string): Promise<HistoryEntry[]> => {
    // Mocking historical API
    return [
      { date: '2025-09-01', ndvi: 0.3, evi: 0.25 },
      { date: '2025-09-15', ndvi: 0.45, evi: 0.4 },
      { date: '2025-10-01', ndvi: 0.65, evi: 0.55 },
    ];
  }
};
