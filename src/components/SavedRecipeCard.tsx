import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ChefHat, Trash2, ArrowRight, Loader2, Globe } from 'lucide-react';
import { Recipe } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
import { usePlatePalateStore } from '@/lib/store';
interface SavedRecipeCardProps {
  recipe: Recipe;
}
export function SavedRecipeCard({ recipe }: SavedRecipeCardProps) {
  const queryClient = useQueryClient();
  const userId = usePlatePalateStore(s => s.userId);
  const unlikeMutation = useMutation({
    mutationFn: () => api(`/api/recipes/${recipe.id}/action`, {
      method: 'POST',
      body: JSON.stringify({ userId, action: 'unlike' })
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-recipes', userId] });
      toast.info("Removed from your collection");
    }
  });
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      className="group bg-card rounded-4xl overflow-hidden border border-border shadow-soft hover:shadow-card-hover transition-all"
    >
      <Link to={`/recipe/${recipe.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rost-earth/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <span className="text-white text-sm font-bold flex items-center gap-2">
            Cook this <ArrowRight className="w-4 h-4" />
          </span>
        </div>
        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-rost-earth/80 backdrop-blur-md border border-white/10 text-white text-[10px] font-black uppercase tracking-tight">
          {recipe.sourceName}
        </div>
      </Link>
      <div className="p-6 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-rost-olive/70">
            <Globe className="w-3 h-3" />
            <span>{recipe.sourceName}</span>
          </div>
          <h3 className="font-display font-black text-xl leading-tight line-clamp-1 group-hover:text-rost-terracotta transition-colors tracking-tighter text-rost-earth">
            <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
          </h3>
        </div>
        <div className="flex items-center justify-between text-[10px] text-muted-foreground font-black uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-rost-terracotta" />
            <span>{recipe.cookingTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat className="w-3.5 h-3.5 text-rost-olive" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>
        <div className="pt-4 border-t border-border flex gap-3">
          <Button
            asChild
            variant="secondary"
            className="flex-1 rounded-2xl h-10 text-xs font-bold bg-rost-beige/30 hover:bg-rost-beige/60 text-rost-earth"
          >
            <Link to={`/recipe/${recipe.id}`}>Details</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            disabled={unlikeMutation.isPending}
            className="h-10 w-10 rounded-2xl text-muted-foreground hover:text-rost-clay hover:bg-rost-clay/10"
            onClick={(e) => { e.preventDefault(); unlikeMutation.mutate(); }}
          >
            {unlikeMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin text-rost-terracotta" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}