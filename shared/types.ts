export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface User {
  id: string;
  name: string;
}
export type Difficulty = 'easy' | 'medium' | 'hard';
export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  ingredients: string[];
  instructions: string[];
  category: string;
  cuisine: string;
  cookingTime: string;
  difficulty: Difficulty;
}
export interface UserPreference {
  id: string; // Synonymous with userId for IndexedEntity compatibility
  userId: string;
  likedRecipeIds: string[];
  dislikedRecipeIds: string[];
}
export interface RecipeFilters {
  cuisine?: string[];
  category?: string[];
  maxTime?: number;
  difficulty?: Difficulty[];
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}