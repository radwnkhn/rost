import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface PlatePalateState {
  userId: string;
  isSidebarOpen: boolean;
  setUserId: (id: string) => void;
  toggleSidebar: () => void;
  likedRecipeIds: string[]; // For optimistic header counter
  setLikedRecipeIds: (ids: string[]) => void;
}
export const usePlatePalateStore = create<PlatePalateState>()(
  persist(
    (set) => ({
      userId: 'u1',
      isSidebarOpen: false,
      likedRecipeIds: [],
      setUserId: (id: string) => set({ userId: id }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setLikedRecipeIds: (ids: string[]) => set({ likedRecipeIds: ids }),
    }),
    {
      name: 'plate-palate-ui-storage',
    }
  )
);