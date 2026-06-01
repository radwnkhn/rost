import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, RecipeEntity, UserPreferenceEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import { Recipe } from "@shared/types";
import { MOCK_RECIPES } from "@shared/mock-data";
interface RostEnv extends Env {
  SPOONACULAR_API_KEY?: string;
}
export function userRoutes(app: Hono<{ Bindings: RostEnv }>) {
  const ScraperEngine = {
    async getScrapedRecipes(): Promise<Recipe[]> {
      return [...MOCK_RECIPES];
    }
  };
  const passesFilters = (recipe: Recipe, filters: { cuisines: string[], categories: string[], diets: string[], maxTime: number }) => {
    if (filters.cuisines.length > 0 && !filters.cuisines.some(c => recipe.cuisine.toLowerCase().includes(c.toLowerCase()))) return false;
    if (filters.categories.length > 0 && !filters.categories.some(c => recipe.category.toLowerCase().includes(c.toLowerCase()))) return false;
    const timeMatch = recipe.cookingTime.match(/(\d+)/);
    const mins = timeMatch ? parseInt(timeMatch[1], 10) : 0;
    if (mins > filters.maxTime) return false;
    return true;
  };
  const fetchFromSpoonacular = async (env: RostEnv, endpoint: string, params: Record<string, string> = {}) => {
    const apiKey = env.SPOONACULAR_API_KEY;
    if (!apiKey) return null;
    try {
      const url = new URL(`https://api.spoonacular.com/recipes/${endpoint}`);
      url.searchParams.append("apiKey", apiKey);
      Object.entries(params).forEach(([k, v]) => {
        if (v && v.trim() !== "" && v !== "undefined") url.searchParams.append(k, v);
      });
      const res = await fetch(url.toString(), { signal: AbortSignal.timeout(5000) });
      return res.ok ? await res.json() : null;
    } catch (err) {
      console.error("[Spoonacular] Error:", err);
      return null;
    }
  };
  const mapSpoonToRost = (r: any): Recipe => ({
    id: String(r.id),
    title: r.title || "Untitled",
    description: (r.summary || "").replace(/<[^>]*>?/gm, ''),
    imageUrl: r.image || "https://images.unsplash.com/photo-1495195129352-aec325b55b65?auto=format&fit=crop&w=800&q=80",
    ingredients: r.extendedIngredients?.map((i: any) => i.original) || [],
    instructions: r.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || ["Follow standard preparation techniques."],
    category: r.dishTypes?.[0] || "Main",
    cuisine: r.cuisines?.[0] || "Global",
    cookingTime: `${r.readyInMinutes || 30} mins`,
    difficulty: (r.readyInMinutes || 30) < 30 ? 'easy' : 'medium',
    sourceName: r.sourceName || "Spoonacular Editorial",
    sourceUrl: r.sourceUrl || `https://spoonacular.com/recipes/${r.id}`,
    servings: `${r.servings || 2} servings`,
    notes: "Imported via editorial enrichment pipeline."
  });
  app.get('/api/recipes', async (c) => {
    try {
      const userId = c.req.query('userId') || 'u1';
      const cuisineParam = c.req.query('cuisine') || '';
      const typeParam = c.req.query('type') || '';
      const dietParam = c.req.query('diet') || '';
      const maxTime = parseInt(c.req.query('maxTime') || '120', 10);
      const filterConfig = {
        cuisines: cuisineParam ? cuisineParam.split(',') : [],
        categories: typeParam ? typeParam.split(',') : [],
        diets: dietParam ? dietParam.split(',') : [],
        maxTime
      };
      const pref = await UserPreferenceEntity.getForUser(c.env, userId);
      const swipedIds = new Set([...pref.likedRecipeIds, ...pref.dislikedRecipeIds]);
      const scraped = await ScraperEngine.getScrapedRecipes();
      const filteredScraped = scraped.filter(r => !swipedIds.has(r.id) && passesFilters(r, filterConfig));
      let fallbacks: Recipe[] = [];
      if (filteredScraped.length < 5) {
        const spoonData = await fetchFromSpoonacular(c.env, "complexSearch", {
          number: "15",
          addRecipeInformation: "true",
          cuisine: cuisineParam,
          type: typeParam,
          diet: dietParam,
          maxReadyTime: String(maxTime)
        }) as any;
        if (spoonData?.results) {
          fallbacks = spoonData.results
            .map(mapSpoonToRost)
            .filter((r: Recipe) => !swipedIds.has(r.id));
        }
      }
      const all = [...filteredScraped, ...fallbacks];
      return ok(c, all.sort(() => Math.random() - 0.5));
    } catch (err) {
      console.error(err);
      return bad(c, "Failed to load discovery deck");
    }
  });
  app.get('/api/recipes/:id', async (c) => {
    const id = c.req.param('id');
    const inst = new RecipeEntity(c.env, id);
    if (await inst.exists()) return ok(c, await inst.getState());
    const scraped = await ScraperEngine.getScrapedRecipes();
    const found = scraped.find(r => r.id === id);
    if (found) return ok(c, found);
    if (/^\d+$/.test(id)) {
      const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
      if (r) return ok(c, mapSpoonToRost(r));
    }
    return notFound(c);
  });
  app.get('/api/saved-recipes', async (c) => {
    const userId = c.req.query('userId') || 'u1';
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const scraped = await ScraperEngine.getScrapedRecipes();
    const results = await Promise.all(pref.likedRecipeIds.map(async (id) => {
      const inst = new RecipeEntity(c.env, id);
      if (await inst.exists()) return await inst.getState();
      const s = scraped.find(r => r.id === id);
      if (s) return s;
      if (/^\d+$/.test(id)) {
        const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
        return r ? mapSpoonToRost(r) : null;
      }
      return null;
    }));
    return ok(c, results.filter(Boolean));
  });
  app.post('/api/recipes/:id/action', async (c) => {
    const id = c.req.param('id');
    const { userId, action } = (await c.req.json()) as { userId: string, action: 'like' | 'dislike' | 'unlike' };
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