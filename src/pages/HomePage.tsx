import React, { useState, useCallback, forwardRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useHotkeys } from 'react-hotkeys-hook';
import { Sparkles, RefreshCcw } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
import { RecipeCard } from '@/components/RecipeCard';
import { MOCK_RECIPES } from '@shared/mock-data';
import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/sonner';
import { usePlatePalateStore } from '@/lib/store';
// Fixing framer-motion warning: Function components cannot be given refs
const ForwardedRecipeCard = forwardRef<HTMLDivElement, any>((props, ref) => (
  <div ref={ref}>
    <RecipeCard {...props} />
  </div>
));
ForwardedRecipeCard.displayName = "ForwardedRecipeCard";
export function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const recipes = MOCK_RECIPES;
  const currentRecipe = recipes[currentIndex];
  const likeRecipe = usePlatePalateStore((s) => s.likeRecipe);
  const handleLike = useCallback(() => {
    if (currentIndex < recipes.length) {
      const recipe = recipes[currentIndex];
      likeRecipe(recipe.id);
      toast.success(`Saved ${recipe.title}!`, {
        icon: <Sparkles className="w-4 h-4 text-primary-orange" />
      });
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, recipes, likeRecipe]);
  const handleSkip = useCallback(() => {
    if (currentIndex < recipes.length) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, recipes]);
  const handleReset = () => {
    setCurrentIndex(0);
    toast.info("Discovery deck refreshed!");
  };
  // Keyboard controls
  useHotkeys('right', handleLike, [handleLike]);
  useHotkeys('left', handleSkip, [handleSkip]);
  return (
    <AppLayout className="flex flex-col h-screen overflow-hidden bg-background">
      <Header />
      <main className="flex-1 relative flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full">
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
                  Start Over
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Quick Tip */}
          {currentRecipe && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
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