import React, { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import type { ClassifyResult } from "@workspace/api-client-react";

interface ResultCardProps {
  result: ClassifyResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const binColorMap: Record<string, string> = {
    Green: "#22c55e",
    Blue: "#3b82f6",
    Red: "#ef4444",
    Black: "#6b7280",
  };

  const color = binColorMap[result.bin_color] || "#a3a3a3";

  return (
    <div className="relative w-full overflow-hidden border border-[#2a2a2a] rounded-xl bg-[#111111] shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="flex items-center justify-center w-16 h-16 text-2xl font-bold text-white rounded-full shadow-inner"
            style={{ backgroundColor: color }}
          >
            {result.category.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#f5f5f5] mb-1 capitalize">
              {result.item}
            </h2>
            <div className="flex flex-wrap gap-2">
              <span
                className="px-2 py-0.5 text-xs font-medium rounded-md text-white"
                style={{ backgroundColor: color }}
              >
                {result.category}
              </span>
              {result.recyclable ? (
                <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-100 bg-green-900/30 border border-green-900/50 rounded-md">
                  <Check size={12} className="text-green-500" /> Recyclable
                </span>
              ) : (
                <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-red-100 bg-red-900/30 border border-red-900/50 rounded-md">
                  <X size={12} className="text-red-500" /> Non-recyclable
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a]">
            <p className="text-sm text-[#f5f5f5] leading-relaxed">
              {result.disposal_tip}
            </p>
          </div>
          {result.india_specific_note && (
            <p className="text-xs italic text-[#a3a3a3]">
              * {result.india_specific_note}
            </p>
          )}
        </div>
      </div>

      {showToast && (
        <div className="absolute bottom-0 left-0 right-0 p-2 text-sm font-medium text-center text-green-900 bg-green-500 animate-in fade-in slide-in-from-bottom-2">
          +10 pts earned 🌱
        </div>
      )}
    </div>
  );
}
