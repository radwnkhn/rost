import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RecipeFilters } from '@shared/types';
interface RostState {
  userId: string;
  isSidebarOpen: boolean;
  filters: RecipeFilters;
  setUserId: (id: string) => void;
  toggleSidebar: () => void;
  setFilters: (filters: Partial<RecipeFilters>) => void;
  resetFilters: () => void;
}
const DEFAULT_FILTERS: RecipeFilters = {
  cuisine: [],
  category: [],
  diet: [],
  maxTime: 60,
};
export const usePlatePalateStore = create<RostState>()(
  persist(
    (set) => ({
      userId: 'u1',
      isSidebarOpen: false,
      filters: DEFAULT_FILTERS,
      setUserId: (id: string) => set({ userId: id }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setFilters: (newFilters: Partial<RecipeFilters>) => 
        set((state) => ({ 
          filters: { ...state.filters, ...newFilters } 
        })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
    }),
    {
      name: 'rost-ui-storage',
    }
  )
);