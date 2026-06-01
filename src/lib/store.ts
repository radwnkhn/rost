import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface RostState {
  userId: string;
  isSidebarOpen: boolean;
  setUserId: (id: string) => void;
  toggleSidebar: () => void;
}
export const usePlatePalateStore = create<RostState>()(
  persist(
    (set) => ({
      userId: 'u1',
      isSidebarOpen: false,
      setUserId: (id: string) => set({ userId: id }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    }),
    {
      name: 'rost-ui-storage',
    }
  )
);