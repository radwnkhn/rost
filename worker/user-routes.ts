import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, RecipeEntity, UserPreferenceEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import { Recipe } from "@shared/types";
// Properly extending Env to include optional API keys
interface RostEnv extends Env {
  SPOONACULAR_API_KEY?: string;
}
export function userRoutes(app: Hono<{ Bindings: RostEnv }>) {
  const SPOONACULAR_BASE = "https://api.spoonacular.com/recipes";
  const fetchFromSpoonacular = async (env: RostEnv, endpoint: string, params: Record<string, string> = {}) => {
    const apiKey = env.SPOONACULAR_API_KEY;
    if (!apiKey) {
      console.warn("[Spoonacular] No API key found in environment");
      return null;
    }
    try {
      const url = new URL(`${SPOONACULAR_BASE}/${endpoint}`);
      url.searchParams.append("apiKey", apiKey);
      Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));
      const res = await fetch(url.toString());
      if (!res.ok) {
        console.error(`[Spoonacular] API Error: ${res.status} ${res.statusText}`);
        return null;
      }
      return await res.json();
    } catch (err) {
      console.error("[Spoonacular] Fetch Exception:", err);
      return null;
    }
  };
  const stripHtml = (html: string | null | undefined) => {
    if (!html) return "";
    return html.replace(/<[^>]*>?/gm, '');
  };
  app.get('/api/recipes', async (c) => {
    await RecipeEntity.ensureSeed(c.env);
    const userId = c.req.query('userId') || 'u1';
    const cuisine = c.req.query('cuisine');
    const type = c.req.query('category');
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const swipedIds = new Set([...pref.likedRecipeIds, ...pref.dislikedRecipeIds]);
    const spoonData = await fetchFromSpoonacular(c.env, "complexSearch", {
      number: "20",
      addRecipeInformation: "true",
      fillIngredients: "true",
      cuisine: cuisine || "",
      type: type || "",
    }) as any;
    let recipes: Recipe[] = [];
    if (spoonData?.results) {
      recipes = spoonData.results.map((r: any) => ({
        id: String(r.id),
        title: r.title,
        description: stripHtml(r.summary || r.title),
        imageUrl: r.image,
        ingredients: r.extendedIngredients?.map((i: any) => i.original) || [],
        instructions: r.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || ["Refer to original recipe details."],
        category: r.dishTypes?.[0] || "General",
        cuisine: r.cuisines?.[0] || "International",
        cookingTime: `${r.readyInMinutes} mins`,
        difficulty: r.readyInMinutes < 20 ? 'easy' : r.readyInMinutes < 45 ? 'medium' : 'hard'
      }));
    } else {
      const { items } = await RecipeEntity.list(c.env, null, 50);
      recipes = items;
    }
    const filtered = recipes.filter(r => !swipedIds.has(r.id));
    return ok(c, filtered);
  });
  app.get('/api/recipes/:id', async (c) => {
    const id = c.req.param('id');
    if (!isNaN(Number(id))) {
      const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
      if (r) {
        const recipe: Recipe = {
          id: String(r.id),
          title: r.title,
          description: stripHtml(r.summary || ""),
          imageUrl: r.image,
          ingredients: r.extendedIngredients?.map((i: any) => i.original) || [],
          instructions: r.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || ["Cook as per general directions."],
          category: r.dishTypes?.[0] || "General",
          cuisine: r.cuisines?.[0] || "International",
          cookingTime: `${r.readyInMinutes} mins`,
          difficulty: r.readyInMinutes < 20 ? 'easy' : r.readyInMinutes < 45 ? 'medium' : 'hard'
        };
        return ok(c, recipe);
      }
    }
    const recipeInst = new RecipeEntity(c.env, id);
    if (!await recipeInst.exists()) return notFound(c, 'Recipe not found');
    return ok(c, await recipeInst.getState());
  });
  app.get('/api/saved-recipes', async (c) => {
    const userId = c.req.query('userId') || 'u1';
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const recipes = await Promise.all(
      pref.likedRecipeIds.map(async (id) => {
        const inst = new RecipeEntity(c.env, id);
        if (await inst.exists()) return await inst.getState();
        if (!isNaN(Number(id))) {
          const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
          if (r) return {
            id: String(r.id),
            title: r.title,
            description: stripHtml(r.summary || ""),
            imageUrl: r.image,
            ingredients: r.extendedIngredients?.map((i: any) => i.original) || [],
            instructions: r.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || [],
            category: r.dishTypes?.[0] || "General",
            cuisine: r.cuisines?.[0] || "International",
            cookingTime: `${r.readyInMinutes} mins`,
            difficulty: 'medium'
          } as Recipe;
        }
        return null;
      })
    );
    return ok(c, recipes.filter((r): r is Recipe => r !== null));
  });
  app.post('/api/recipes/:id/action', async (c) => {
    const id = c.req.param('id');
    const { userId, action } = (await c.req.json()) as { userId: string, action: 'like' | 'dislike' | 'unlike' };
    if (!userId) return bad(c, 'userId required');
    const prefInst = new UserPreferenceEntity(c.env, userId);
    await prefInst.mutate((s) => {
      const state = s.userId ? s : { id: userId, userId, likedRecipeIds: [], dislikedRecipeIds: [] };
      if (action === 'like') {
        if (!state.likedRecipeIds.includes(id)) state.likedRecipeIds.push(id);
        state.dislikedRecipeIds = state.dislikedRecipeIds.filter(rid => rid !== id);
      } else if (action === 'dislike') {
        if (!state.dislikedRecipeIds.includes(id)) state.dislikedRecipeIds.push(id);
        state.likedRecipeIds = state.likedRecipeIds.filter(rid => rid !== id);
      } else if (action === 'unlike') {
        state.likedRecipeIds = state.likedRecipeIds.filter(rid => rid !== id);
      }
      return state;
    });
    return ok(c, { success: true });
  });
}