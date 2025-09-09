import MapView from "@/components/MapView";
import SmartCompass from "@/components/SmartCompass";
import JourneyCard from "@/components/JourneyCard";
import UploadButton from "@/components/UploadButton";
import BackgroundFX from "@/components/BackgroundFX";
import { Sparkles } from "lucide-react";

export default function Index() {
  const tokenSet = Boolean(import.meta.env.VITE_MAPBOX_TOKEN);
  return (
    <div
      className={`relative min-h-screen ${tokenSet ? "" : "bg-gradient-to-b from-indigo-50 to-white"}`}
    >
      <BackgroundFX />
      <MapView />

      {/* Top overlay header + search */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center gap-4 p-4">
        <div className="pointer-events-auto w-full max-w-2xl">
          <div className="mx-auto mb-3 flex w-max items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 px-1 py-1 shadow-xl">
            <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span
                className={`${tokenSet ? "text-slate-800" : "text-slate-700"} font-semibold`}
              >
                Experience Crafters
              </span>
            </div>
          </div>
          <div className="rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 p-[2px] shadow-2xl">
            <div className="rounded-full bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 p-3">
              <SmartCompass />
            </div>
          </div>
        </div>
      </div>

      {/* Floating upload button */}
      <div className="absolute bottom-5 right-5 z-10">
        <UploadButton />
      </div>

      {/* Bottom sheet with journey details */}
      <JourneyCard />

      {/* Fallback banner when Mapbox token is missing */}
      {!tokenSet && (
        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-sm text-slate-700 shadow">
          Set VITE_MAPBOX_TOKEN to enable Mapbox features like tiles and
          routing.
        </div>
      )}
    </div>
  );
}
