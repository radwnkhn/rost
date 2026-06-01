import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface PlatePalateState {
  likedRecipeIds: string[];
  likeRecipe: (id: string) => void;
  unlikeRecipe: (id: string) => void;
  isLiked: (id: string) => boolean;
}
export const usePlatePalateStore = create<PlatePalateState>()(
  persist(
    (set, get) => ({
      likedRecipeIds: [],
      likeRecipe: (id: string) => {
        const { likedRecipeIds } = get();
        if (!likedRecipeIds.includes(id)) {
          set({ likedRecipeIds: [...likedRecipeIds, id] });
        }
      },
      unlikeRecipe: (id: string) => {
        const { likedRecipeIds } = get();
        set({ likedRecipeIds: likedRecipeIds.filter((rid) => rid !== id) });
      },
      isLiked: (id: string) => {
        return get().likedRecipeIds.includes(id);
      },
    }),
    {
      name: 'plate-palate-storage',
    }
  )
);