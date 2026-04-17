import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from "@/components/BottomNav";
import { HomeScreen } from "@/pages/HomeScreen";
import { HistoryScreen } from "@/pages/HistoryScreen";
import { LeaderboardScreen } from "@/pages/LeaderboardScreen";
import { GuideScreen } from "@/pages/GuideScreen";

const queryClient = new QueryClient();

type Tab = "home" | "history" | "leaderboard" | "guide";

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <div className="relative mx-auto w-full max-w-[430px] min-h-[100dvh] bg-[#0a0a0a] shadow-2xl overflow-hidden shadow-black/50">
      {/* Screen container with simple fade effect */}
      <div className="h-full w-full relative">
        {activeTab === "home" && <HomeScreen />}
        {activeTab === "history" && <HistoryScreen />}
        {activeTab === "leaderboard" && <LeaderboardScreen />}
        {activeTab === "guide" && <GuideScreen />}
      </div>
      
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

function App() {
  // Apply dark class to body
  React.useEffect(() => {
    document.documentElement.classList.add("dark");
    document.body.style.backgroundColor = "#000";
    document.body.style.display = "flex";
    document.body.style.justifyContent = "center";
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
