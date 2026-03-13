import AsyncStorage from '@react-native-async-storage/async-storage';
import { Farm } from '../../types/farm.types';

const FARMS_CACHE_KEY = 'sat2farm_cached_farms';

export const cacheFarms = async (farms: Farm[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FARMS_CACHE_KEY, JSON.stringify(farms));
  } catch (error) {
    console.warn('Failed to cache farms:', error);
  }
};

export const getCachedFarms = async (): Promise<Farm[] | null> => {
  try {
    const raw = await AsyncStorage.getItem(FARMS_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached farms:', error);
    return null;
  }
};

export const clearFarmCache = async (): Promise<void> => {
  await AsyncStorage.removeItem(FARMS_CACHE_KEY);
};
