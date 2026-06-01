import { IndexedEntity } from "./core-utils";
import type { User, Recipe, UserPreference } from "@shared/types";
import { MOCK_RECIPES, MOCK_USERS } from "@shared/mock-data";
// USER ENTITY
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// RECIPE ENTITY
export class RecipeEntity extends IndexedEntity<Recipe> {
  static readonly entityName = "recipe";
  static readonly indexName = "recipes";
  static readonly initialState: Recipe = {
    id: "",
    title: "",
    description: "",
    imageUrl: "",
    ingredients: [],
    instructions: [],
    category: "",
    cuisine: "",
    cookingTime: "",
    difficulty: "easy",
    authorHandle: "",
    instagramUrl: "",
    servings: ""
  };
  static seedData = MOCK_RECIPES;
}
// USER PREFERENCE ENTITY
export class UserPreferenceEntity extends IndexedEntity<UserPreference> {
  static readonly entityName = "preference";
  static readonly indexName = "preferences";
  static readonly initialState: UserPreference = {
    id: "",
    userId: "",
    likedRecipeIds: [],
    dislikedRecipeIds: []
  };
  static keyOf<U extends { id: string }>(state: U): string {
    return state.id;
  }
  static async getForUser(env: any, userId: string): Promise<UserPreference> {
    const inst = new UserPreferenceEntity(env, userId);
    const state = await inst.getState();
    if (!state.userId) {
      return { id: userId, userId, likedRecipeIds: [], dislikedRecipeIds: [] };
    }
    return state;
  }
}