import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useHotkeys } from 'react-hotkeys-hook';
import { Sparkles, RefreshCcw, Heart, X } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
import { RecipeCard } from '@/components/RecipeCard';
import { Button } from '@/components/ui/button';
import { Toaster, toast } from 'sonner';
import { api } from '@/lib/api-client';
import { Recipe } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
import { usePlatePalateStore } from '@/lib/store';
export function HomePage() {
  const queryClient = useQueryClient();
  const userId = usePlatePalateStore(s => s.userId);
  const filters = usePlatePalateStore(s => s.filters);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState(0);
  // RESET LOGIC: Ensure deck starts from beginning when discovery parameters change
  useEffect(() => {
    setCurrentIndex(0);
    setExitDirection(0);
  }, [filters, userId]);
  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    params.append('userId', userId);
    if (filters.cuisine.length > 0) params.append('cuisine', filters.cuisine.join(','));
    if (filters.category.length > 0) params.append('type', filters.category.join(','));
    if (filters.diet.length > 0) params.append('diet', filters.diet.join(','));
    params.append('maxTime', String(filters.maxTime));
    return params.toString();
  }, [userId, filters]);
  const { data: recipes, isLoading, error, refetch } = useQuery({
    queryKey: ['recipes', 'discovery', userId, filters],
    queryFn: () => api<Recipe[]>(`/api/recipes?${queryParams}`),
    staleTime: 0,
  });
  const swipeMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'like' | 'dislike' }) =>
      api(`/api/recipes/${id}/action`, {
        method: 'POST',
        body: JSON.stringify({ userId, action }),
      }),
    onSuccess: (_, variables) => {
      if (variables.action === 'like') {
        queryClient.invalidateQueries({ queryKey: ['saved-recipes', userId] });
      }
    },
  });
  const currentRecipe = recipes?.[currentIndex];
  const handleLike = useCallback(() => {
    if (currentRecipe) {
      setExitDirection(1);
      swipeMutation.mutate({ id: currentRecipe.id, action: 'like' });
      toast.success(`Savouring ${currentRecipe.title}!`, {
        icon: <Heart className="w-4 h-4 fill-rost-terracotta text-rost-terracotta" />
      });
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentRecipe, swipeMutation]);
  const handleSkip = useCallback(() => {
    if (currentRecipe) {
      setExitDirection(-1);
      swipeMutation.mutate({ id: currentRecipe.id, action: 'dislike' });
      toast("Passed on that one", {
        icon: <X className="w-4 h-4 text-rost-clay" />
      });
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentRecipe, swipeMutation]);
  const handleReset = async () => {
    setCurrentIndex(0);
    setExitDirection(0);
    await queryClient.invalidateQueries({ queryKey: ['recipes', 'discovery'] });
    refetch();
    toast.info("Discovery deck refreshed!");
  };
  // Hotkeys are stable and depend on the presence of a recipe to trigger actions
  useHotkeys('right', handleLike, { enabled: !!currentRecipe }, [handleLike]);
  useHotkeys('left', handleSkip, { enabled: !!currentRecipe }, [handleSkip]);
  return (
    <AppLayout className="flex flex-col h-screen overflow-hidden bg-background">
      <Header />
      <main className="flex-1 relative flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full">
          <div className="mb-8 text-center animate-fade-in">
            <h2 className="text-lg font-bold text-rost-olive/80 flex items-center gap-2 justify-center tracking-tight">
              <Sparkles className="w-4 h-4 text-rost-terracotta" /> Find your next meal with Rost
            </h2>
          </div>
          {isLoading ? (
            <div className="w-full max-w-md aspect-[4/5] bg-card rounded-4xl border border-border p-6 space-y-6 shadow-soft">
              <Skeleton className="w-full h-2/3 rounded-4xl bg-rost-beige/30" />
              <div className="space-y-3">
                <Skeleton className="h-8 w-3/4 bg-rost-beige/30" />
                <Skeleton className="h-4 w-full bg-rost-beige/30" />
              </div>
            </div>
          ) : error ? (
            <div className="text-center space-y-6 max-w-sm p-12 bg-card rounded-4xl border border-border shadow-soft">
              <p className="text-rost-clay font-bold text-xl">Service Interrupted</p>
              <p className="text-muted-foreground">We're having trouble connecting to the pantry. Try refreshing or check your connection.</p>
              <Button variant="outline" className="rounded-full border-rost-terracotta text-rost-terracotta hover:bg-rost-terracotta/10 px-8 h-12 font-bold" onClick={handleReset}>Try Again</Button>
            </div>
          ) : (
            <div className="relative w-full max-w-md aspect-[4/5] flex items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                {currentRecipe ? (
                  <motion.div
                    key={currentRecipe.id}
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{
                      x: exitDirection * 600,
                      opacity: 0,
                      rotate: exitDirection * 60,
                      transition: { duration: 0.5, ease: "anticipate" }
                    }}
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    className="absolute inset-0"
                  >
                    <RecipeCard
                      recipe={currentRecipe}
                      onLike={handleLike}
                      onSkip={handleSkip}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 max-w-sm px-8 py-14 rounded-4xl bg-card border border-border shadow-soft"
                  >
                    <div className="w-20 h-20 bg-rost-beige/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RefreshCcw className="w-10 h-10 text-rost-olive" />
                    </div>
                    <h3 className="text-3xl font-display font-black text-rost-earth tracking-tighter">Deck Cleared</h3>
                    <p className="text-muted-foreground text-lg leading-snug font-medium">
                      Try adjusting your filters if you're not finding what you're looking for!
                    </p>
                    <Button
                      size="lg"
                      onClick={handleReset}
                      className="btn-rost-terracotta rounded-full px-10 h-12 text-base font-bold"
                    >
                      Discovery Refresh
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          {currentRecipe && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-xs text-rost-earth/40 hidden md:flex items-center gap-12 font-black uppercase tracking-widest"
            >
              <div className="flex items-center gap-2 group">
                <span className="p-1 rounded-lg border border-border group-hover:bg-rost-clay group-hover:text-white transition-colors">←</span>
                <span>Pass</span>
              </div>
              <div className="flex items-center gap-2 group">
                <span>Savour</span>
                <span className="p-1 rounded-lg border border-border group-hover:bg-rost-terracotta group-hover:text-white transition-colors">→</span>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Toaster position="bottom-center" richColors />
    </AppLayout>
  );
}