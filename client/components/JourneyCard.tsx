import { useEffect } from "react";
import { useJourneyStore } from "@/store/journey";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";

export default function JourneyCard() {
  const { journeyData, sheetOpen, setSheetOpen } = useJourneyStore();

  useEffect(() => {
    if (journeyData) setSheetOpen(true);
  }, [journeyData, setSheetOpen]);

  return (
    <Drawer open={sheetOpen} onOpenChange={setSheetOpen}>
      <DrawerContent className="max-h-[75vh]">
        <div className="mx-auto w-full max-w-2xl p-4">
          <DrawerHeader>
            <DrawerTitle className="text-left text-xl">
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 bg-clip-text text-transparent">
                Your Journey
              </span>
            </DrawerTitle>
          </DrawerHeader>
          {journeyData && (
            <div className="space-y-4">
              <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                {journeyData.narrative}
              </p>
              <Separator />
              {journeyData.images && journeyData.images.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {journeyData.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Journey visual ${i + 1}`}
                      className="w-full h-36 object-cover rounded-xl shadow-sm"
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </div>
          )}
          <DrawerFooter />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
