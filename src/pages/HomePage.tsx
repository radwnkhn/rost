import React, { useState, useCallback, forwardRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useHotkeys } from 'react-hotkeys-hook';
import { Sparkles, RefreshCcw, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
import { RecipeCard } from '@/components/RecipeCard';
import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/sonner';
import { api } from '@/lib/api-client';
import { Recipe } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
interface ForwardedRecipeCardProps {
  recipe: Recipe;
  onLike: () => void;
  onSkip: () => void;
}
const ForwardedRecipeCard = forwardRef<HTMLDivElement, ForwardedRecipeCardProps>((props, ref) => (
  <div ref={ref}>
    <RecipeCard recipe={props.recipe} onLike={props.onLike} onSkip={props.onSkip} />
  </div>
));
ForwardedRecipeCard.displayName = "ForwardedRecipeCard";
export function HomePage() {
  const queryClient = useQueryClient();
  const [currentIndex, setCurrentIndex] = useState(0);
  const { data: recipes, isLoading, error } = useQuery({
    queryKey: ['recipes', 'discovery'],
    queryFn: () => api<Recipe[]>('/api/recipes?userId=u1'),
  });
  const swipeMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'like' | 'dislike' }) =>
      api(`/api/recipes/${id}/action`, {
        method: 'POST',
        body: JSON.stringify({ userId: 'u1', action }),
      }),
    onSuccess: (_, variables) => {
      if (variables.action === 'like') {
        queryClient.invalidateQueries({ queryKey: ['saved-recipes'] });
      }
    },
  });
  const currentRecipe = recipes?.[currentIndex];
  const handleLike = useCallback(() => {
    if (currentRecipe) {
      swipeMutation.mutate({ id: currentRecipe.id, action: 'like' });
      toast.success(`Saved ${currentRecipe.title}!`, {
        icon: <Sparkles className="w-4 h-4 text-primary-orange" />
      });
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentRecipe, swipeMutation]);
  const handleSkip = useCallback(() => {
    if (currentRecipe) {
      swipeMutation.mutate({ id: currentRecipe.id, action: 'dislike' });
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentRecipe, swipeMutation]);
  const handleReset = () => {
    setCurrentIndex(0);
    queryClient.invalidateQueries({ queryKey: ['recipes'] });
    toast.info("Discovery deck refreshed!");
  };
  useHotkeys('right', handleLike, [handleLike]);
  useHotkeys('left', handleSkip, [handleSkip]);
  return (
    <AppLayout className="flex flex-col h-screen overflow-hidden bg-background">
      <Header />
      <main className="flex-1 relative flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full">
          {isLoading ? (
            <div className="w-full max-w-md aspect-[4/5] bg-card rounded-3xl border border-border p-6 space-y-6">
              <Skeleton className="w-full h-2/3 rounded-2xl" />
              <div className="space-y-3">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
          ) : error ? (
            <div className="text-center space-y-4">
              <p className="text-destructive font-semibold">Failed to load recipes</p>
              <Button onClick={() => queryClient.invalidateQueries({ queryKey: ['recipes'] })}>Try Again</Button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {currentRecipe ? (
                <motion.div
                  key={currentRecipe.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ x: 200, opacity: 0 }}
                  transition={{ type: "spring", damping: 20, stiffness: 300 }}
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
                  className="text-center space-y-6 max-w-md"
                >
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCcw className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-3xl font-display font-bold">No more recipes!</h3>
                  <p className="text-muted-foreground text-lg">
                    You've reached the end of the deck. Change your filters or start over to find more inspiration.
                  </p>
                  <Button
                    size="lg"
                    onClick={handleReset}
                    className="btn-primary-orange rounded-full px-8 h-12"
                  >
                    Refresh Deck
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
          {currentRecipe && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-sm text-muted-foreground hidden md:flex items-center gap-4"
            >
              <span className="px-2 py-1 bg-secondary rounded border border-border">← Left to skip</span>
              <span className="px-2 py-1 bg-secondary rounded border border-border">Right to save →</span>
            </motion.div>
          )}
        </div>
      </main>
      <Toaster position="bottom-center" />
    </AppLayout>
  );
}