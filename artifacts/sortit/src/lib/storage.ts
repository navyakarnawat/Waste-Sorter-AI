export interface HistoryItemType {
  id: string;
  item: string;
  category: string;
  bin_color: string;
  recyclable: boolean;
  disposal_tip: string;
  india_specific_note: string;
  timestamp: number;
}

export const getPoints = (): number => {
  const pts = localStorage.getItem("sortit_points");
  return pts ? parseInt(pts, 10) : 0;
};

export const addPoints = (points: number): number => {
  const current = getPoints();
  const next = current + points;
  localStorage.setItem("sortit_points", next.toString());
  // Dispatch a custom event so other components can listen to changes
  window.dispatchEvent(new Event("sortit_points_updated"));
  return next;
};

export const getHistory = (): HistoryItemType[] => {
  const hist = localStorage.getItem("sortit_history");
  if (!hist) return [];
  try {
    return JSON.parse(hist);
  } catch (e) {
    return [];
  }
};

export const addToHistory = (item: Omit<HistoryItemType, "id" | "timestamp">) => {
  const history = getHistory();
  const newItem: HistoryItemType = {
    ...item,
    id: Math.random().toString(36).substring(2, 9),
    timestamp: Date.now(),
  };
  const updated = [newItem, ...history].slice(0, 20); // Keep max 20
  localStorage.setItem("sortit_history", JSON.stringify(updated));
};

export const clearHistory = () => {
  localStorage.removeItem("sortit_history");
};

export const getApartment = (): string => {
  return localStorage.getItem("sortit_apartment") || "My Apartment";
};

export const setApartment = (name: string) => {
  localStorage.setItem("sortit_apartment", name);
};
