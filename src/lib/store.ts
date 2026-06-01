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
      filters: { ...DEFAULT_FILTERS },
      setUserId: (id: string) => set({ userId: id }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setFilters: (newFilters: Partial<RecipeFilters>) =>
        set((state) => {
          const validatedFilters = { ...newFilters };
          if (typeof validatedFilters.maxTime === 'number') {
            validatedFilters.maxTime = Math.max(5, Math.min(180, validatedFilters.maxTime));
          }
          return {
            filters: { ...state.filters, ...validatedFilters }
          };
        }),
      resetFilters: () => set({
        filters: { ...DEFAULT_FILTERS }
      }),
    }),
    {
      name: 'rost-final-v3', // Unique key to prevent legacy hydration issues
    }
  )
);