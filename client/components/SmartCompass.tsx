import { useEffect, useState } from "react";
import { useJourneyStore } from "@/store/journey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Search } from "lucide-react";

export default function SmartCompass() {
  const { setUserLocation, generateJourney, isLoading } = useJourneyStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }, [setUserLocation]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    await generateJourney(query.trim());
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full mx-auto flex items-center gap-3 rounded-full p-2 pl-3"
    >
      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md">
        <Search className="h-4 w-4" />
      </div>
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search with the Smart Compass..."
        className="border-0 bg-transparent focus-visible:ring-0 placeholder:text-slate-400"
      />
      <Button
        type="submit"
        disabled={isLoading}
        className="rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 hover:brightness-110 shadow-lg"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Crafting
          </span>
        ) : (
          "Go"
        )}
      </Button>
    </form>
  );
}
