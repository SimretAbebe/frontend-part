import { useEffect, useRef } from "react";
import mapboxgl, { LngLatLike, Map } from "mapbox-gl";
import { useJourneyStore } from "@/store/journey";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || "";

export default function MapView() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const { userLocation, journeyData } = useJourneyStore();
  const tokenSet = Boolean(import.meta.env.VITE_MAPBOX_TOKEN);

  // Initialize the map when token is present
  useEffect(() => {
    if (!tokenSet) return; // Skip init when token missing
    if (!mapContainer.current || mapRef.current) return;

    const center: LngLatLike = [
      userLocation?.longitude ?? -122.4194,
      userLocation?.latitude ?? 37.7749,
    ];

    try {
      const map = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center,
        zoom: 13,
        attributionControl: true,
      });

      map.addControl(
        new mapboxgl.NavigationControl({ visualizePitch: true }),
        "top-right",
      );
      map.addControl(
        new mapboxgl.GeolocateControl({
          positionOptions: { enableHighAccuracy: true },
          trackUserLocation: true,
          showUserHeading: true,
        }),
      );

      mapRef.current = map;

      return () => {
        map.remove();
        mapRef.current = null;
      };
    } catch (err) {
      // Guard against runtime errors
      console.error(err);
    }
  }, [tokenSet]);

  // Update center when location changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !userLocation) return;
    map.setCenter([userLocation.longitude, userLocation.latitude]);
  }, [userLocation]);

  // Render route when journeyData changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const sourceId = "journey-route";
    const layerId = "journey-route-layer";

    if (journeyData?.route) {
      const geojson = {
        type: "Feature" as const,
        properties: {},
        geometry: journeyData.route,
      };

      if (map.getSource(sourceId)) {
        (map.getSource(sourceId) as mapboxgl.GeoJSONSource).setData(geojson);
      } else {
        map.addSource(sourceId, { type: "geojson", data: geojson });
        map.addLayer({
          id: layerId,
          type: "line",
          source: sourceId,
          paint: {
            "line-color": "#7c3aed",
            "line-width": 5,
            "line-opacity": 0.85,
          },
        });
      }
      // Fit bounds to route
      const coords = journeyData.route.coordinates;
      const bounds = new mapboxgl.LngLatBounds();
      coords.forEach((c) => bounds.extend(c as [number, number]));
      map.fitBounds(bounds, { padding: 60, duration: 800 });
    } else {
      if (map.getLayer(layerId)) map.removeLayer(layerId);
      if (map.getSource(sourceId)) map.removeSource(sourceId);
    }
  }, [journeyData]);

  return <div ref={mapContainer} className="absolute inset-0" />;
}
