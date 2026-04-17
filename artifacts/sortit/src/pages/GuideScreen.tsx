import React, { useState } from "react";
import { Search, Check, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface GuideItem {
  name: string;
  category: string;
  bin_color: "Green" | "Blue" | "Red" | "Black";
  recyclable: boolean;
}

interface GuideSection {
  title: string;
  icon: string;
  items: GuideItem[];
}

const guideData: GuideSection[] = [
  {
    title: "Kitchen",
    icon: "🍽",
    items: [
      { name: "Chai cup (clay)", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Chai cup (plastic)", category: "Dry Waste", bin_color: "Blue", recyclable: false },
      { name: "Coconut shell", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Food scraps", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Plastic bag", category: "Dry Waste", bin_color: "Blue", recyclable: false },
      { name: "Newspaper", category: "Dry Waste", bin_color: "Blue", recyclable: true },
      { name: "Glass bottle", category: "Dry Waste", bin_color: "Blue", recyclable: true },
      { name: "Aluminium foil", category: "Dry Waste", bin_color: "Blue", recyclable: false },
    ],
  },
  {
    title: "Festival",
    icon: "🪔",
    items: [
      { name: "Pooja flowers", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Incense ash", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Diyas (clay)", category: "Wet Waste", bin_color: "Green", recyclable: false },
      { name: "Thermocol decoration", category: "Dry Waste", bin_color: "Black", recyclable: false },
      { name: "Puja coconut", category: "Wet Waste", bin_color: "Green", recyclable: false },
    ],
  },
  {
    title: "Packaging",
    icon: "📦",
    items: [
      { name: "Tetra pak", category: "Dry Waste", bin_color: "Blue", recyclable: true },
      { name: "Bubble wrap", category: "Dry Waste", bin_color: "Black", recyclable: false },
      { name: "Cardboard box", category: "Dry Waste", bin_color: "Blue", recyclable: true },
      { name: "Styrofoam", category: "Dry Waste", bin_color: "Black", recyclable: false },
      { name: "Plastic bottle", category: "Dry Waste", bin_color: "Blue", recyclable: true },
    ],
  },
  {
    title: "Electronics",
    icon: "⚡",
    items: [
      { name: "Broken phone", category: "E-Waste", bin_color: "Red", recyclable: false },
      { name: "Charger", category: "E-Waste", bin_color: "Red", recyclable: false },
      { name: "Batteries", category: "Hazardous", bin_color: "Red", recyclable: false },
      { name: "CFL bulb", category: "Hazardous", bin_color: "Red", recyclable: false },
      { name: "Earphones", category: "E-Waste", bin_color: "Red", recyclable: false },
    ],
  },
  {
    title: "Sanitary",
    icon: "🩺",
    items: [
      { name: "Used diaper", category: "Sanitary", bin_color: "Black", recyclable: false },
      { name: "Sanitary pad", category: "Sanitary", bin_color: "Black", recyclable: false },
      { name: "Medical waste", category: "Hazardous", bin_color: "Red", recyclable: false },
    ],
  },
];

const binColorMap: Record<string, string> = {
  Green: "#22c55e",
  Blue: "#3b82f6",
  Red: "#ef4444",
  Black: "#6b7280",
};

function ItemRow({ item }: { item: GuideItem }) {
  const color = binColorMap[item.bin_color] || "#a3a3a3";
  
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#2a2a2a] last:border-0 hover:bg-[#1a1a1a] px-2 -mx-2 rounded transition-colors">
      <div className="flex items-center gap-3">
        <div 
          className="w-3 h-3 rounded-full shrink-0" 
          style={{ backgroundColor: color }} 
        />
        <div>
          <div className="font-medium text-sm text-[#f5f5f5]">{item.name}</div>
          <div className="text-[10px] text-[#a3a3a3] flex items-center gap-2 mt-0.5">
            <span style={{ color }}>{item.bin_color} Bin</span>
            <span>•</span>
            <span>{item.category}</span>
          </div>
        </div>
      </div>
      <div>
        {item.recyclable ? (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-green-100 bg-green-900/30 border border-green-900/50 rounded-md">
            <Check size={10} className="text-green-500" /> Recyclable
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-red-100 bg-red-900/30 border border-red-900/50 rounded-md">
            <X size={10} className="text-red-500" /> No
          </span>
        )}
      </div>
    </div>
  );
}

export function GuideScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  const isSearching = searchQuery.trim().length > 0;
  
  const allItemsFlat = guideData.flatMap(section => 
    section.items.map(item => ({ ...item, section: section.title }))
  );

  const filteredItems = isSearching 
    ? allItemsFlat.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pb-[80px]">
      <header className="px-5 py-4 border-b border-[#2a2a2a] bg-[#111111] sticky top-0 z-10">
        <h1 className="text-xl font-bold mb-4">Waste Guide 📖</h1>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items, categories..."
            className="w-full pl-9 pr-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#f5f5f5] placeholder:text-[#a3a3a3] focus:outline-none focus:border-green-500 transition-colors"
          />
        </div>
      </header>

      <main className="flex-1 p-5">
        {isSearching ? (
          <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-4">
            <h3 className="text-xs font-semibold text-[#a3a3a3] mb-3 uppercase tracking-wider">
              Search Results ({filteredItems.length})
            </h3>
            {filteredItems.length > 0 ? (
              <div className="flex flex-col">
                {filteredItems.map((item, i) => (
                  <ItemRow key={i} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#a3a3a3] text-sm">
                No items found for "{searchQuery}"
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <Accordion type="multiple" className="w-full" defaultValue={["item-0"]}>
              {guideData.map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-[#2a2a2a] last:border-0 px-4">
                  <AccordionTrigger className="hover:no-underline py-4 text-[#f5f5f5]">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{section.icon}</span>
                      <span className="font-semibold">{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-0 pb-4">
                    <div className="flex flex-col">
                      {section.items.map((item, i) => (
                        <ItemRow key={i} item={item} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </main>
    </div>
  );
}
