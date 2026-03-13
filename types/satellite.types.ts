export interface SatelliteData {
  farmId: string;
  ndvi: number;       // -1 to 1
  evi: number;
  lai: number;
  cloudCover: number; // percentage
  timestamp: string;
}

export interface HistoryEntry {
  date: string;
  ndvi: number;
  evi: number;
}
