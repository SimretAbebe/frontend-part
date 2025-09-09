import { create } from "zustand";
import axios from "axios";
import type {
  GenerateJourneyRequest,
  GenerateJourneyResponse,
  LatLng,
  UploadImageResponse,
} from "@shared/api";

export interface JourneyState {
  userLocation: LatLng | null;
  isLoading: boolean;
  journeyData: GenerateJourneyResponse | null;
  sheetOpen: boolean;
  setUserLocation: (loc: LatLng) => void;
  setSheetOpen: (open: boolean) => void;
  generateJourney: (query: string) => Promise<void>;
  uploadImage: (file: File) => Promise<UploadImageResponse>;
}

export const useJourneyStore = create<JourneyState>((set, get) => ({
  userLocation: null,
  isLoading: false,
  journeyData: null,
  sheetOpen: false,
  setUserLocation: (loc) => set({ userLocation: loc }),
  setSheetOpen: (open) => set({ sheetOpen: open }),
  generateJourney: async (query: string) => {
    let { userLocation } = get();
    if (!userLocation) {
      // Fallback to a default location if permission is denied or unavailable
      userLocation = { latitude: 37.7749, longitude: -122.4194 };
      set({ userLocation });
    }
    set({ isLoading: true });
    try {
      const payload: GenerateJourneyRequest = { query, location: userLocation };
      const { data } = await axios.post<GenerateJourneyResponse>(
        "/api/generate-journey",
        payload,
      );
      set({ journeyData: data, isLoading: false, sheetOpen: true });
    } catch (e) {
      set({ isLoading: false });
      throw e;
    }
  },
  uploadImage: async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const { data } = await axios.post<UploadImageResponse>(
      "/api/upload-image",
      form,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return data;
  },
}));
