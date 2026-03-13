export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',

  // Farms
  FARMS: '/farms',
  FARM: (farmId: string) => `/farms/${farmId}`,

  // Satellite
  SATELLITE: (farmId: string) => `/satellite/${farmId}`,
  SATELLITE_HISTORY: (farmId: string) => `/satellite/${farmId}/history`,

  // Weather
  WEATHER: (farmId: string) => `/weather/${farmId}`,
};
