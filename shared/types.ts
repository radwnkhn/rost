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
  authorHandle: string;
  instagramUrl: string;
  servings: string;
  notes?: string;
}
export interface UserPreference {
  id: string; // Synonymous with userId for IndexedEntity compatibility
  userId: string;
  likedRecipeIds: string[];
  dislikedRecipeIds: string[];
}
export interface RecipeFilters {
  cuisine: string[];
  category: string[];
  diet: string[];
  maxTime: number;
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