import React from "react";
import { Home, History, Trophy, BookOpen } from "lucide-react";

type Tab = "home" | "history" | "leaderboard" | "guide";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "home" as Tab, label: "Home", icon: Home },
    { id: "history" as Tab, label: "History", icon: History },
    { id: "leaderboard" as Tab, label: "Leaderboard", icon: Trophy },
    { id: "guide" as Tab, label: "Guide", icon: BookOpen },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center w-full bg-black">
      <div className="w-full max-w-[430px] h-[60px] bg-[#111111] flex items-center justify-around border-t border-[#2a2a2a]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                isActive ? "text-[#22c55e]" : "text-[#525252]"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
