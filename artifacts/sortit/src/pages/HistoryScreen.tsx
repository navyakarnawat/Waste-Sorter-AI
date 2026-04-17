import React, { useEffect, useState } from "react";
import { Trash2, History } from "lucide-react";
import { getHistory, clearHistory, type HistoryItemType } from "../lib/storage";
import { HistoryItem } from "../components/HistoryItem";

export function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItemType[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    if (window.confirm("Clear all history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pb-[80px]">
      <header className="px-5 py-4 border-b border-[#2a2a2a] bg-[#111111] flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-xl font-bold">Recent Classifications</h1>
        {history.length > 0 && (
          <button
            onClick={handleClear}
            className="p-2 text-[#a3a3a3] hover:text-red-500 transition-colors rounded-full hover:bg-[#1a1a1a]"
            title="Clear history"
          >
            <Trash2 size={18} />
          </button>
        )}
      </header>

      <main className="flex-1 p-5">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center px-4">
            <div className="w-16 h-16 mb-4 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center">
              <History className="text-[#525252]" size={24} />
            </div>
            <p className="text-[#a3a3a3] font-medium">No items classified yet.</p>
            <p className="text-sm text-[#525252] mt-1">Start from Home!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <HistoryItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
