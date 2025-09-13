import { create } from "zustand";

interface UseThemeStoreProps {
  theme: string;
  setTheme: (theme: string) => void;
}

export const useThemeStore = create<UseThemeStoreProps>((set) => ({
  theme: localStorage.getItem("theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("theme", theme);
    set({ theme });
  },
}));
