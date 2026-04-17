import React, { useState, useRef, useEffect } from "react";
import { Camera, Search } from "lucide-react";
import { useClassifyWaste } from "@workspace/api-client-react";
import { addPoints, addToHistory, getPoints } from "../lib/storage";
import { ResultCard } from "../components/ResultCard";
import { useToast } from "@/hooks/use-toast";

const CITIES = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Other",
];

export function HomeScreen() {
  const { toast } = useToast();
  const [points, setPoints] = useState(0);
  const [city, setCity] = useState("Mumbai");
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: classify, isPending, data: result } = useClassifyWaste();

  useEffect(() => {
    setPoints(getPoints());
    const handlePointsUpdate = () => setPoints(getPoints());
    window.addEventListener("sortit_points_updated", handlePointsUpdate);
    return () => window.removeEventListener("sortit_points_updated", handlePointsUpdate);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClassify = () => {
    if (!text && !imageFile) {
      toast({
        title: "Please provide an item",
        description: "Upload a photo or type an item name.",
        variant: "destructive",
      });
      return;
    }

    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(",")[1];
        submitClassification({
          city,
          imageBase64: base64Data,
          mimeType: imageFile.type,
          text: text || undefined,
        });
      };
      reader.readAsDataURL(imageFile);
    } else {
      submitClassification({ city, text });
    }
  };

  const submitClassification = (payload: any) => {
    classify(
      { data: payload },
      {
        onSuccess: (data) => {
          addToHistory({
            item: data.item,
            category: data.category,
            bin_color: data.bin_color,
            recyclable: data.recyclable,
            disposal_tip: data.disposal_tip,
            india_specific_note: data.india_specific_note,
          });
          addPoints(10);
          setText("");
          setImageFile(null);
          setImagePreview(null);
        },
        onError: () => {
          toast({
            title: "Classification failed",
            description: "Try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pb-[80px]">
      <header className="px-5 py-4 border-b border-[#2a2a2a] bg-[#111111]">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">SortIt 🌿</h1>
          <div className="px-3 py-1 text-sm font-semibold text-green-900 bg-green-500 rounded-full shadow-sm">
            🌱 {points} pts
          </div>
        </div>
        <div className="mt-3">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full p-2 text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg focus:outline-none focus:border-green-500 text-[#f5f5f5]"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="flex-1 p-5 overflow-y-auto">
        <div className="space-y-6">
          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative flex flex-col items-center justify-center p-8 transition-colors border-2 border-dashed rounded-xl border-[#2a2a2a] hover:border-green-500/50 bg-[#111111] cursor-pointer group overflow-hidden"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {imagePreview ? (
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="block w-full h-full object-contain bg-black/50 backdrop-blur-sm"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/60 transition-opacity">
                  <span className="text-sm font-medium text-white">Tap to change</span>
                </div>
              </div>
            ) : (
              <>
                <div className="p-4 mb-3 rounded-full bg-[#1a1a1a] group-hover:bg-[#2a2a2a] transition-colors">
                  <Camera size={28} className="text-[#a3a3a3] group-hover:text-green-500" />
                </div>
                <p className="text-sm font-medium text-[#f5f5f5]">
                  Photograph your waste item
                </p>
                <p className="text-xs text-[#a3a3a3] mt-1">Tap to select image</p>
              </>
            )}
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-[#2a2a2a]"></div>
            <span className="flex-shrink-0 px-4 text-xs font-medium text-[#a3a3a3]">
              — or —
            </span>
            <div className="flex-grow border-t border-[#2a2a2a]"></div>
          </div>

          {/* Text Input Area */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
            />
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type item name (e.g. chai cup, tetra pak...)"
              className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-[#f5f5f5] placeholder:text-[#a3a3a3] focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>

          <button
            onClick={handleClassify}
            disabled={isPending || (!text && !imageFile)}
            className="w-full py-3.5 px-4 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:hover:bg-green-500 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {isPending ? "Analyzing..." : "Classify Item"}
          </button>

          {/* Loading State */}
          {isPending && (
            <div className="p-6 border border-[#2a2a2a] rounded-xl bg-[#111111] animate-pulse">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-[#1a1a1a]" />
                <div className="space-y-2 flex-1">
                  <div className="h-5 bg-[#1a1a1a] rounded w-1/2" />
                  <div className="h-4 bg-[#1a1a1a] rounded w-1/4" />
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="h-4 bg-[#1a1a1a] rounded w-full" />
                <div className="h-4 bg-[#1a1a1a] rounded w-5/6" />
              </div>
              <p className="text-sm text-center text-[#a3a3a3] mt-6">
                Analysing your waste item...
              </p>
            </div>
          )}

          {/* Result State */}
          {result && !isPending && <ResultCard result={result} />}
        </div>
      </main>
    </div>
  );
}
