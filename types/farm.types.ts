export interface Point {
  lat: number;
  lng: number;
}

export interface Farm {
  farmId: string;
  name: string;
  cropType: string;
  polygon: Point[];
  area: number; // in hectares
  createdAt: string;
}

export interface CreateFarmRequest {
  name: string;
  polygon: Point[];
  cropType: string;
  farmerId: string;
}
