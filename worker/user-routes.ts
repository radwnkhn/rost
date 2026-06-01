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
  // SIMULATED INSTAGRAM SCRAPER ENGINE
  const ScraperEngine = {
    async getScrapedRecipes(): Promise<Recipe[]> {
      // In a real world, this would call a headless browser or a scraping service
      // Here we simulate the return of high-quality, curated "scraped" content
      return [...MOCK_RECIPES];
    },
    async enrichWithSocialMetadata(recipe: Partial<Recipe>): Promise<Recipe> {
      // Logic to ensure every recipe has the "scraped" feel
      return {
        ...recipe,
        authorHandle: recipe.authorHandle || "@discovery.bot",
        instagramUrl: recipe.instagramUrl || `https://instagram.com/reels/${recipe.id}`,
        servings: recipe.servings || "2-4 servings",
        notes: recipe.notes || "Chef's tip: Always season as you go!"
      } as Recipe;
    }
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
    instructions: r.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || ["Prepare as directed."],
    category: r.dishTypes?.[0] || "Main",
    cuisine: r.cuisines?.[0] || "Global",
    cookingTime: `${r.readyInMinutes || 30} mins`,
    difficulty: (r.readyInMinutes || 30) < 30 ? 'easy' : 'medium',
    authorHandle: `@spoonacular_finds`,
    instagramUrl: `https://instagram.com/explore/tags/cooking`,
    servings: `${r.servings || 2} servings`,
    notes: "Imported via secondary metadata enrichment."
  });
  app.get('/api/recipes', async (c) => {
    try {
      const userId = c.req.query('userId') || 'u1';
      const pref = await UserPreferenceEntity.getForUser(c.env, userId);
      const swipedIds = new Set([...pref.likedRecipeIds, ...pref.dislikedRecipeIds]);
      // PRIMARY SOURCE: Scraper Engine (High Quality Curated)
      const scraped = await ScraperEngine.getScrapedRecipes();
      // SECONDARY SOURCE: Fallback to Spoonacular if deck needs more volume
      let fallbacks: Recipe[] = [];
      if (scraped.length < 10) {
        const spoonData = await fetchFromSpoonacular(c.env, "complexSearch", {
          number: "10",
          addRecipeInformation: "true",
          cuisine: c.req.query('cuisine') || "",
          type: c.req.query('type') || "",
        }) as any;
        if (spoonData?.results) fallbacks = spoonData.results.map(mapSpoonToRost);
      }
      const all = [...scraped, ...fallbacks];
      const filtered = all.filter(r => !swipedIds.has(r.id));
      return ok(c, filtered.sort(() => Math.random() - 0.5));
    } catch (err) {
      return bad(c, "Failed to load discovery deck");
    }
  });
  app.get('/api/recipes/:id', async (c) => {
    const id = c.req.param('id');
    // Check local store first
    const inst = new RecipeEntity(c.env, id);
    if (await inst.exists()) return ok(c, await inst.getState());
    // Check scraped cache
    const scraped = await ScraperEngine.getScrapedRecipes();
    const found = scraped.find(r => r.id === id);
    if (found) return ok(c, found);
    // Fallback to API
    if (/^\d+$/.test(id)) {
      const r = await fetchFromSpoonacular(c.env, `${id}/information`) as any;
      if (r) return ok(c, mapSpoonToRost(r));
    }
    return notFound(c);
  });
  app.get('/api/saved-recipes', async (c) => {
    const userId = c.req.query('userId') || 'u1';
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    // Fetch detailed objects for all liked IDs
    const results = await Promise.all(pref.likedRecipeIds.map(async (id) => {
      const inst = new RecipeEntity(c.env, id);
      if (await inst.exists()) return await inst.getState();
      const scraped = await ScraperEngine.getScrapedRecipes();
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