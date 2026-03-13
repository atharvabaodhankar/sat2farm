export const BASE_URL = process.env.EXPO_PUBLIC_SAT2FARM_BASE_URL || 'https://api.sat2farm.mock';
export const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '';

export const CACHE_TTL = {
  SATELLITE: 1000 * 60 * 30, // 30 minutes
  WEATHER: 1000 * 60 * 15,   // 15 minutes
  FARMS: 1000 * 60 * 60,     // 1 hour
};
