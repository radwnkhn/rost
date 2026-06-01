import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Clock, ChefHat, Heart, X, Instagram } from 'lucide-react';
import { Recipe } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
interface RecipeCardProps {
  recipe: Recipe;
  onLike: () => void;
  onSkip: () => void;
}
export function RecipeCard({ recipe, onLike, onSkip }: RecipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-300, -200, 0, 200, 300], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const skipOpacity = useTransform(x, [-100, -20], [1, 0]);
  const likeScale = useTransform(x, [0, 150], [0.8, 1.1]);
  const skipScale = useTransform(x, [-150, 0], [1.1, 0.8]);
  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      onLike();
    } else if (info.offset.x < -100) {
      onSkip();
    }
  };
  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 0.98 }}
      className="relative h-full w-full max-w-sm sm:max-w-md cursor-grab active:cursor-grabbing select-none"
    >
      <motion.div style={{ opacity: likeOpacity, scale: likeScale }} className="overlay-label-savour">SAVOUR</motion.div>
      <motion.div style={{ opacity: skipOpacity, scale: skipScale }} className="overlay-label-pass">PASS</motion.div>
      <div className="h-full w-full bg-card rounded-4xl overflow-hidden shadow-2xl border border-border flex flex-col group">
        {/* Image Section */}
        <div className="relative h-[65%] w-full overflow-hidden">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
          {/* Scraped Author Badge */}
          <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl">
            <div className="w-6 h-6 rounded-full bg-rost-terracotta flex items-center justify-center">
              <Instagram className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold tracking-tight">{recipe.authorHandle}</span>
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <Badge className="bg-rost-terracotta hover:bg-rost-terracotta text-white border-none mb-3 px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-lg">
              {recipe.category}
            </Badge>
            <h2 className="text-3xl font-display font-black text-white leading-none tracking-tighter drop-shadow-md">
              {recipe.title}
            </h2>
          </div>
        </div>
        {/* Info Section */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-card">
          <p className="text-muted-foreground line-clamp-2 text-base leading-snug font-medium italic">
            "{recipe.description}"
          </p>
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-rost-terracotta" />
              <span>{recipe.cookingTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-rost-olive" />
              <span className="capitalize">{recipe.difficulty}</span>
            </div>
          </div>
          <div className="flex gap-4 pt-6">
            <button
              onClick={(e) => { e.stopPropagation(); onSkip(); }}
              className="flex-1 h-14 rounded-2xl bg-rost-beige/30 dark:bg-rost-earth/40 hover:bg-rost-clay/10 text-rost-clay dark:text-rost-beige flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
              aria-label="Skip recipe"
            >
              <X className="w-7 h-7 stroke-[3px]" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onLike(); }}
              className="flex-[1.5] h-14 rounded-2xl bg-rost-terracotta text-white flex items-center justify-center gap-2 hover:brightness-110 hover:scale-105 active:scale-95 transition-all shadow-button-glow font-bold"
              aria-label="Savour recipe"
            >
              <Heart className="w-6 h-6 fill-current" />
              <span>SAVOUR</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}