import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, RecipeEntity, UserPreferenceEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // SEEDING
  const ensureSeeded = async (env: Env) => {
    await RecipeEntity.ensureSeed(env);
    await UserEntity.ensureSeed(env);
  };
  // RECIPES DISCOVERY
  app.get('/api/recipes', async (c) => {
    await ensureSeeded(c.env);
    const userId = c.req.query('userId') || 'u1'; // Default for demo
    // Get all recipes
    const { items: allRecipes } = await RecipeEntity.list(c.env, null, 100);
    // Get user preferences to filter out swiped ones
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const swipedIds = new Set([...pref.likedRecipeIds, ...pref.dislikedRecipeIds]);
    // Apply filters from query params
    const cuisine = c.req.queries('cuisine[]');
    const category = c.req.queries('category[]');
    let filtered = allRecipes.filter(r => !swipedIds.has(r.id));
    if (cuisine && cuisine.length > 0) {
      filtered = filtered.filter(r => cuisine.includes(r.cuisine));
    }
    if (category && category.length > 0) {
      filtered = filtered.filter(r => category.includes(r.category));
    }
    return ok(c, filtered);
  });
  app.get('/api/recipes/:id', async (c) => {
    const id = c.req.param('id');
    const recipe = new RecipeEntity(c.env, id);
    if (!await recipe.exists()) return notFound(c, 'Recipe not found');
    return ok(c, await recipe.getState());
  });
  // SAVED RECIPES
  app.get('/api/saved-recipes', async (c) => {
    const userId = c.req.query('userId') || 'u1';
    const pref = await UserPreferenceEntity.getForUser(c.env, userId);
    const recipes = await Promise.all(
      pref.likedRecipeIds.map(async (id) => {
        const r = new RecipeEntity(c.env, id);
        return await r.getState();
      })
    );
    return ok(c, recipes.filter(r => r.id !== ""));
  });
  // ACTIONS (LIKE/DISLIKE)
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