import { RequestHandler } from "express";
import { GenerateJourneyRequest, GenerateJourneyResponse } from "@shared/api";

function buildSimpleRoute(lng: number, lat: number) {
  // Build a simple curving route around the user's location
  const delta = 0.01;
  const points: [number, number][] = [
    [lng, lat],
    [lng + delta, lat + delta * 0.2],
    [lng + delta * 0.6, lat + delta * 0.8],
    [lng + delta * 0.2, lat + delta * 0.4],
    [lng + delta * 1.2, lat + delta * 0.6],
  ];
  return { type: "LineString" as const, coordinates: points };
}

export const handleGenerateJourney: RequestHandler = (req, res) => {
  const body = req.body as GenerateJourneyRequest | undefined;
  if (!body?.query || !body?.location) {
    return res.status(400).json({ message: "Missing query or location" });
  }
  const { location, query } = body;
  const route = buildSimpleRoute(location.longitude, location.latitude);

  const response: GenerateJourneyResponse = {
    narrative:
      `Your journey for: "${query}" starts at your current spot and winds through a scenic path. ` +
      `Follow the highlighted route on the map. Capture the moments and explore nearby sights as you go.`,
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=1200&q=80&auto=format&fit=crop",
    ],
    route,
  };

  res.status(200).json(response);
};
