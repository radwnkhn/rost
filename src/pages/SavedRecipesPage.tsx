import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bookmark, Sparkles, PlusCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { SavedRecipeCard } from '@/components/SavedRecipeCard';
import { api } from '@/lib/api-client';
import { Recipe } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
import { usePlatePalateStore } from '@/lib/store';
export function SavedRecipesPage() {
  const userId = usePlatePalateStore(s => s.userId);
  const { data: savedRecipes, isLoading } = useQuery({
    queryKey: ['saved-recipes', userId],
    queryFn: () => api<Recipe[]>(`/api/saved-recipes?userId=${userId}`),
    enabled: !!userId,
  });
  return (
    <AppLayout>
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-display font-black text-rost-gradient flex items-center gap-3 tracking-tighter">
              <Bookmark className="w-8 h-8 text-rost-terracotta fill-current" />
              Kitchen Collection
            </h1>
            <p className="text-muted-foreground text-lg font-medium">
              {isLoading ? 'Refreshing pantry...' : (
                <>
                  <span className="text-rost-olive font-bold">{savedRecipes?.length || 0}</span> {savedRecipes?.length === 1 ? 'recipe' : 'recipes'} curated for your next organic meal.
                </>
              )}
            </p>
          </div>
          <Button asChild className="btn-rost-terracotta rounded-full px-6 h-11 font-bold">
            <Link to="/" className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Discovery
            </Link>
          </Button>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-video w-full rounded-3xl bg-rost-beige/30" />
                <Skeleton className="h-6 w-3/4 bg-rost-beige/30" />
                <Skeleton className="h-4 w-1/2 bg-rost-beige/30" />
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {savedRecipes && savedRecipes.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {savedRecipes.map((recipe) => (
                  <SavedRecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-24 text-center space-y-6 bg-card border border-border rounded-4xl shadow-soft"
              >
                <div className="w-24 h-24 bg-rost-beige/30 rounded-full flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-rost-olive" />
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="text-2xl font-black text-rost-earth tracking-tight">Pantry is empty</h3>
                  <p className="text-muted-foreground font-medium">
                    Start swiping to find delicious recipes and save them to your kitchen collection for later inspiration!
                  </p>
                </div>
                <Button asChild size="lg" className="btn-rost-terracotta rounded-full px-10 h-12 font-bold">
                  <Link to="/">Start Swiping</Link>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </AppLayout>
  );
}