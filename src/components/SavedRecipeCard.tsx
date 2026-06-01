import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ChefHat, Trash2, ArrowRight, Loader2 } from 'lucide-react';
import { Recipe } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
interface SavedRecipeCardProps {
  recipe: Recipe;
}
export function SavedRecipeCard({ recipe }: SavedRecipeCardProps) {
  const queryClient = useQueryClient();
  const unlikeMutation = useMutation({
    mutationFn: () => api(`/api/recipes/${recipe.id}/action`, {
      method: 'POST',
      body: JSON.stringify({ userId: 'u1', action: 'unlike' })
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-recipes'] });
      toast.info("Removed from your collection");
    },
    onError: () => {
      toast.error("Failed to remove recipe");
    }
  });
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group bg-card rounded-2xl overflow-hidden border border-border shadow-soft hover:shadow-card-hover transition-all"
    >
      <Link to={`/recipe/${recipe.id}`} className="block relative aspect-video overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rost-earth/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="text-white text-sm font-bold flex items-center gap-1">
            View Details <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
      <div className="p-5 space-y-4 bg-card">
        <div className="space-y-1">
          <Badge variant="secondary" className="bg-rost-olive/10 text-rost-olive border-rost-olive/20 text-[10px] uppercase tracking-wider font-bold h-5 px-1.5">
            {recipe.category}
          </Badge>
          <h3 className="font-bold text-lg leading-tight line-clamp-1 group-hover:text-rost-terracotta transition-colors">
            <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
          </h3>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-rost-terracotta" />
            <span>{recipe.cookingTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat className="w-3.5 h-3.5 text-rost-terracotta" />
            <span className="capitalize">{recipe.difficulty}</span>
          </div>
        </div>
        <div className="pt-2 border-t border-border flex gap-2">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="flex-1 rounded-xl h-9 text-xs font-bold bg-rost-beige/50 hover:bg-rost-beige"
          >
            <Link to={`/recipe/${recipe.id}`}>Open Recipe</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            disabled={unlikeMutation.isPending}
            className="h-9 w-9 rounded-xl text-muted-foreground hover:text-rost-clay hover:bg-rost-clay/10"
            onClick={() => unlikeMutation.mutate()}
          >
            {unlikeMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}