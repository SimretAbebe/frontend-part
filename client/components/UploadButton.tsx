import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useJourneyStore } from "@/store/journey";
import { toast } from "sonner";
import { Camera } from "lucide-react";

export default function UploadButton() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { uploadImage } = useJourneyStore();

  const onSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadImage(file);
      toast.success(res.message || "Image uploaded successfully");
    } catch {
      toast.error("Failed to upload image");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onSelect}
        className="hidden"
      />
      <Button
        onClick={() => inputRef.current?.click()}
        className="group relative h-12 w-32 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 shadow-xl transition hover:scale-[1.02] hover:shadow-2xl"
      >
        <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 blur opacity-40 group-hover:opacity-60" />
        <span className="relative z-10 flex items-center gap-2 text-white">
          <Camera className="h-4 w-4" /> Upload
        </span>
      </Button>
    </>
  );
}
