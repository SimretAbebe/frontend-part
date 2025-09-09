/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface GenerateJourneyRequest {
  query: string;
  location: LatLng;
}

export interface JourneyRoute {
  type: "LineString";
  coordinates: [number, number][]; // [lng, lat]
}

export interface GenerateJourneyResponse {
  narrative: string;
  images?: string[];
  route: JourneyRoute;
}

export interface UploadImageResponse {
  success: boolean;
  url?: string;
  message?: string;
}
