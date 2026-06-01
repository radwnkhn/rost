import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, RecipeEntity, UserPreferenceEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import { Recipe } from "@shared/types";
interface RostEnv extends Env {
  SPOONACULAR_API_KEY?: string;
}
export function userRoutes(app: Hono<{ Bindings: RostEnv }>) {
  const SPOONACULAR_BASE = "https://api.spoonacular.com/recipes";
  const fetchFromSpoonacular = async (env: RostEnv, endpoint: string, params: Record<string, string> = {}) => {
    const apiKey = env.SPOONACULAR_API_KEY;
    if (!apiKey) {
      console.warn("[Spoonacular] API Key missing");
      return null;
    }
    try {
      const url = new URL(`${SPOONACULAR_BASE}/${endpoint}`);
      url.searchParams.append("apiKey", apiKey);
      // Sanitize params: remove empty, null, or undefined
      Object.entries(params).forEach(([k, v]) => {
        if (v && v.trim() !== "" && v !== "undefined" && v !== "null") {
          url.searchParams.append(k, v);
        }
      });
      console.log(`[Spoonacular] Request: ${url.pathname}${url.search}`);
      const res = await fetch(url.toString(), {
        headers: { "Accept": "application/json" },
        signal: AbortSignal.timeout(8000) // 8s timeout for stability
      });
      if (!res.ok) {
        const errText = await res.text();
        console.error(`[Spoonacular] API Error ${res.status}: ${errText}`);
        return null;
      }
      return await res.json();
    } catch (err) {
      console.error("[Spoonacular] Fetch Exception:", err instanceof Error ? err.message : String(err));
      return null;
    }
  };
  const stripHtml = (html: string | null | undefined) => {
    if (!html) return "";
    return html.replace(/<[^>]*>?/gm, '');
  };
  const mapSpoonRecipe = (r: any): Recipe => ({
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
  });
  app.get('/api/recipes', async (c) => {
    try {
      await RecipeEntity.ensureSeed(c.env);
      const userId = c.req.query('userId') || 'u1';
      const cuisine = c.req.query('cuisine');
      const type = c.req.query('type');
      const diet = c.req.query('diet');
      const maxTime = c.req.query('maxTime');
      const pref = await UserPreferenceEntity.getForUser(c.env, userId);
      const swipedIds = new Set([...pref.likedRecipeIds, ...pref.dislikedRecipeIds]);
      const randomOffset = Math.floor(Math.random() * 50);
      const spoonData = await fetchFromSpoonacular(c.env, "complexSearch", {
        number: "40", // Larger pool to ensure enough unique ones
        offset: String(randomOffset),
        sort: "random",
        addRecipeInformation: "true",
        fillIngredients: "true",
        cuisine: cuisine || "",
        type: type || "",
        diet: diet || "",
        maxReadyTime: maxTime || "",
      }) as any;
      let recipes: Recipe[] = [];
      if (spoonData?.results && Array.isArray(spoonData.results) && spoonData.results.length > 0) {
        recipes = spoonData.results.map(mapSpoonRecipe);
      } else {
        console.warn("[Discovery] Falling back to mock data due to empty/failed Spoonacular response");
        const { items } = await RecipeEntity.list(c.env, null, 100);
        recipes = items;
      }
      // Strict filter for un-swiped recipes only
      const filtered = recipes.filter(r => !swipedIds.has(r.id));
      // Shuffle and take a chunk
      const finalSelection = filtered.sort(() => Math.random() - 0.5).slice(0, 15);
      return ok(c, finalSelection);
    } catch (err) {
      console.error("[API Error] /api/recipes failed:", err);
      return bad(c, "Failed to refresh discovery deck");
    }
  });
  app.get('/api/recipes/:id', async (c) => {
    const id = c.req.param('id');
    // If numeric, it's likely a Spoonacular ID
    if (/^\d+$/.test(id)) {
      const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
      if (r) return ok(c, mapSpoonRecipe(r));
    }
    const recipeInst = new RecipeEntity(c.env, id);
    if (!await recipeInst.exists()) return notFound(c, 'Recipe not found');
    return ok(c, await recipeInst.getState());
  });
  app.get('/api/saved-recipes', async (c) => {
    const userId = c.req.query('userId') || 'u1';
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const spoonIds = pref.likedRecipeIds.filter(id => /^\d+$/.test(id));
    const mockIds = pref.likedRecipeIds.filter(id => !/^\d+$/.test(id));
    const mockRecipes = await Promise.all(
      mockIds.map(async (id) => {
        const inst = new RecipeEntity(c.env, id);
        return (await inst.exists()) ? await inst.getState() : null;
      })
    );
    let spoonRecipes: Recipe[] = [];
    if (spoonIds.length > 0) {
      // Chunking for informationBulk if there are many IDs
      const batchIds = spoonIds.slice(0, 50); // API limit usually
      const bulkData = await fetchFromSpoonacular(c.env, "informationBulk", {
        ids: batchIds.join(','),
      }) as any[];
      if (bulkData && Array.isArray(bulkData)) {
        spoonRecipes = bulkData.map(mapSpoonRecipe);
      }
    }
    const all = [...mockRecipes.filter(r => r !== null), ...spoonRecipes];
    return ok(c, all);
  });
  app.post('/api/recipes/:id/action', async (c) => {
    const id = c.req.param('id');
    const { userId, action } = (await c.req.json()) as { userId: string, action: 'like' | 'dislike' | 'unlike' };
    if (!userId) return bad(c, 'userId required');
    const prefInst = new UserPreferenceEntity(c.env, userId);
    await prefInst.mutate((s) => {
      const state = s.userId ? { ...s } : { id: userId, userId, likedRecipeIds: [], dislikedRecipeIds: [] };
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