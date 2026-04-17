import React, { useEffect, useState, useRef } from "react";
import { Edit2, Trophy } from "lucide-react";
import { getPoints, getApartment, setApartment } from "../lib/storage";

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
}

const mockData: LeaderboardEntry[] = [
  { id: "1", name: "Green Valley A-103", points: 340 },
  { id: "2", name: "Sunrise Heights B-12", points: 290 },
  { id: "3", name: "Park View C-7", points: 210 },
  { id: "4", name: "Orchid Residency D-4", points: 95 },
];

export function LeaderboardScreen() {
  const [points, setPoints] = useState(0);
  const [apartmentName, setApartmentName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [countdown, setCountdown] = useState("");
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPoints(getPoints());
    setApartmentName(getApartment());

    const calculateCountdown = () => {
      const now = new Date();
      const nextSunday = new Date();
      nextSunday.setDate(now.getDate() + ((7 - now.getDay()) % 7 || 7));
      nextSunday.setHours(0, 0, 0, 0);

      const diff = nextSunday.getTime() - now.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

      setCountdown(`${days}d ${hours}h`);
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  const handleSaveApartment = () => {
    setApartment(apartmentName);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSaveApartment();
    if (e.key === "Escape") {
      setApartmentName(getApartment());
      setIsEditing(false);
    }
  };

  // Combine mock data with user data, sort, and assign ranks
  const combinedData = [...mockData];
  const userEntryIndex = combinedData.findIndex((e) => e.id === "user");

  if (userEntryIndex > -1) {
    combinedData[userEntryIndex].name = apartmentName;
    combinedData[userEntryIndex].points = points;
  } else {
    combinedData.push({ id: "user", name: apartmentName, points });
  }

  combinedData.sort((a, b) => b.points - a.points);

  const getRankMedal = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return <span className="text-[#a3a3a3] font-medium ml-1">{index + 1}</span>;
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pb-[80px]">
      <header className="px-5 py-4 border-b border-[#2a2a2a] bg-[#111111] sticky top-0 z-10">
        <h1 className="text-xl font-bold">Green Points 🏆</h1>
      </header>

      <main className="flex-1 p-5">
        <div className="mb-8 text-center p-6 bg-[#111111] border border-[#2a2a2a] rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500/50"></div>
          
          <div className="flex justify-center items-center gap-2 mb-2 group">
            {isEditing ? (
              <input
                ref={editInputRef}
                type="text"
                value={apartmentName}
                onChange={(e) => setApartmentName(e.target.value)}
                onBlur={handleSaveApartment}
                onKeyDown={handleKeyDown}
                className="bg-[#1a1a1a] border border-green-500 rounded px-2 py-1 text-sm text-center text-[#f5f5f5] focus:outline-none w-[200px]"
              />
            ) : (
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setIsEditing(true)}
              >
                <span className="text-[#a3a3a3] text-sm font-medium">{apartmentName}</span>
                <Edit2 size={12} className="text-[#525252] group-hover:text-green-500 transition-colors" />
              </div>
            )}
          </div>

          <h2 className="text-3xl font-bold mb-1">
            <span className="text-green-500">{points}</span>
            <span className="text-[#f5f5f5] text-xl ml-2">Points</span>
          </h2>
          <p className="text-xs text-[#a3a3a3] mt-3 bg-[#1a1a1a] inline-block px-3 py-1 rounded-full">
            Resets in <span className="font-semibold text-[#f5f5f5]">{countdown}</span>
          </p>
        </div>

        <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-3 p-4 border-b border-[#2a2a2a] bg-[#1a1a1a] text-xs font-semibold text-[#a3a3a3] uppercase tracking-wider">
            <div className="col-span-2 text-center">Rank</div>
            <div className="col-span-7">Apartment</div>
            <div className="col-span-3 text-right">Points</div>
          </div>
          
          <div className="divide-y divide-[#2a2a2a]">
            {combinedData.map((entry, index) => {
              const isUser = entry.id === "user";
              return (
                <div
                  key={entry.id}
                  className={`grid grid-cols-12 gap-3 p-4 items-center transition-colors ${
                    isUser 
                      ? "bg-green-900/10 border-l-4 border-l-green-500" 
                      : "hover:bg-[#1a1a1a] border-l-4 border-l-transparent"
                  }`}
                >
                  <div className="col-span-2 text-center text-lg flex justify-center">
                    {getRankMedal(index)}
                  </div>
                  <div className={`col-span-7 text-sm truncate ${isUser ? "font-bold text-green-400" : "font-medium text-[#f5f5f5]"}`}>
                    {entry.name}
                    {isUser && <span className="ml-2 text-[10px] bg-green-500 text-black px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">You</span>}
                  </div>
                  <div className="col-span-3 text-right text-sm font-bold text-[#f5f5f5]">
                    {entry.points}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
