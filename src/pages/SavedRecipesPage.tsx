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
export function SavedRecipesPage() {
  const { data: savedRecipes, isLoading } = useQuery({
    queryKey: ['saved-recipes'],
    queryFn: () => api<Recipe[]>('/api/saved-recipes?userId=u1'),
  });
  return (
    <AppLayout>
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground flex items-center gap-3">
              <Bookmark className="w-8 h-8 text-primary-orange" />
              Kitchen Collection
            </h1>
            <p className="text-muted-foreground text-lg">
              {isLoading ? 'Loading...' : `${savedRecipes?.length || 0} ${savedRecipes?.length === 1 ? 'recipe' : 'recipes'} curated for your next meal.`}
            </p>
          </div>
          <Button asChild className="btn-primary-orange rounded-full px-6">
            <Link to="/" className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Find More
            </Link>
          </Button>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-video w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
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
                className="flex flex-col items-center justify-center py-24 text-center space-y-6"
              >
                <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="text-2xl font-bold">Your collection is empty</h3>
                  <p className="text-muted-foreground">
                    Start swiping to find delicious recipes and save them to your kitchen collection for later!
                  </p>
                </div>
                <Button asChild size="lg" className="btn-primary-orange rounded-full px-10 h-12">
                  <Link to="/">Start Discovery</Link>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </AppLayout>
  );
}