import React, { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { ChevronDown, Check, X } from "lucide-react";
import type { HistoryItemType } from "../lib/storage";

interface HistoryItemProps {
  item: HistoryItemType;
}

export function HistoryItem({ item }: HistoryItemProps) {
  const [expanded, setExpanded] = useState(false);

  const binColorMap: Record<string, string> = {
    Green: "#22c55e",
    Blue: "#3b82f6",
    Red: "#ef4444",
    Black: "#6b7280",
  };

  const color = binColorMap[item.bin_color] || "#a3a3a3";

  return (
    <div
      className="border border-[#2a2a2a] rounded-xl bg-[#111111] overflow-hidden transition-all duration-200"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-[#1a1a1a] transition-colors">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <div>
            <div className="font-medium text-[#f5f5f5] capitalize">{item.item}</div>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded text-white"
                style={{ backgroundColor: color }}
              >
                {item.category}
              </span>
              <span className="text-xs text-[#a3a3a3]">
                {formatDistanceToNow(item.timestamp, { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-[#a3a3a3] transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-1 animate-in slide-in-from-top-2 duration-200">
          <div className="w-full h-[1px] bg-[#2a2a2a] mb-3" />
          <div className="mb-3">
            {item.recyclable ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-green-100 bg-green-900/30 rounded-md">
                <Check size={12} className="text-green-500" /> Recyclable
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-red-100 bg-red-900/30 rounded-md">
                <X size={12} className="text-red-500" /> Non-recyclable
              </span>
            )}
          </div>
          <p className="text-sm text-[#f5f5f5] mb-2">{item.disposal_tip}</p>
          {item.india_specific_note && (
            <p className="text-xs italic text-[#a3a3a3]">{item.india_specific_note}</p>
          )}
        </div>
      )}
    </div>
  );
}
