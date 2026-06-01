import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ChefHat, Trash2, ArrowRight } from 'lucide-react';
import { Recipe } from '@shared/types';
import { usePlatePalateStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
interface SavedRecipeCardProps {
  recipe: Recipe;
}
export function SavedRecipeCard({ recipe }: SavedRecipeCardProps) {
  const unlikeRecipe = usePlatePalateStore((s) => s.unlikeRecipe);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all"
    >
      <Link to={`/recipe/${recipe.id}`} className="block relative aspect-video overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="text-white text-sm font-bold flex items-center gap-1">
            View Recipe <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
      <div className="p-5 space-y-4">
        <div className="space-y-1">
          <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-bold h-5 px-1.5">
            {recipe.category}
          </Badge>
          <h3 className="font-bold text-lg leading-tight line-clamp-1 group-hover:text-primary-orange transition-colors">
            <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
          </h3>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{recipe.cookingTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat className="w-3.5 h-3.5" />
            <span className="capitalize">{recipe.difficulty}</span>
          </div>
        </div>
        <div className="pt-2 border-t border-border flex gap-2">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="flex-1 rounded-xl h-9 text-xs font-bold"
          >
            <Link to={`/recipe/${recipe.id}`}>Details</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => unlikeRecipe(recipe.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}