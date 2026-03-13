import { Colors } from '../constants/colors';

export type HealthStatus = 'Stressed' | 'Moderate' | 'Healthy' | 'Peak Health';

export const parseNDVI = (ndvi: number): { status: HealthStatus; color: string; label: string } => {
  if (ndvi < 0.2) {
    return { status: 'Stressed', color: Colors.stressed, label: 'Bare Soil / Stressed Crop' };
  }
  if (ndvi >= 0.2 && ndvi < 0.4) {
    return { status: 'Moderate', color: Colors.sparse, label: 'Sparse / Moderate Health' };
  }
  if (ndvi >= 0.4 && ndvi < 0.8) {
    return { status: 'Healthy', color: Colors.healthy, label: 'Healthy Crop' };
  }
  return { status: 'Peak Health', color: Colors.success, label: 'Very Dense / Peak Health' };
};
