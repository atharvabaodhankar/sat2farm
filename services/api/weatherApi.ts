import { WeatherData } from '../../types/weather.types';
import apiClient from './axiosClient';

export const weatherApi = {
  getWeatherData: async (farmId: string): Promise<WeatherData> => {
    // Mocking API call
    // const response = await apiClient.get(`/weather/${farmId}`);
    // return response.data.data;
    
    return {
      temp: 24.5,
      humidity: 62,
      rainfall: 0,
      soilMoisture: 45, // percentage
      forecast: [
        { date: '2025-10-25', temp: 26, rainProb: 10, description: 'Sunny' },
        { date: '2025-10-26', temp: 23, rainProb: 60, description: 'Rain' },
        { date: '2025-10-27', temp: 22, rainProb: 80, description: 'Showers' },
        { date: '2025-10-28', temp: 24, rainProb: 30, description: 'Partly Cloudy' },
        { date: '2025-10-29', temp: 25, rainProb: 0, description: 'Clear' },
      ]
    };
  }
};
