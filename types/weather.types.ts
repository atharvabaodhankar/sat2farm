export interface ForecastDay {
  date: string;
  temp: number;
  rainProb: number;
  description: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  rainfall: number;
  soilMoisture: number;
  forecast: ForecastDay[];
}
