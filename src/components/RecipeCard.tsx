import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Clock, ChefHat, Heart, X } from 'lucide-react';
import { Recipe } from '@shared/types';
import { Badge } from '@/components/ui/badge';
interface RecipeCardProps {
  recipe: Recipe;
  onLike: () => void;
  onSkip: () => void;
}
export function RecipeCard({ recipe, onLike, onSkip }: RecipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);
  const opacity = useTransform(x, [-250, -150, 0, 150, 250], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const skipOpacity = useTransform(x, [-150, -50], [1, 0]);
  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 120) {
      onLike();
    } else if (info.offset.x < -120) {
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
      {/* Action Overlays */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-12 right-10 z-30 border-4 border-rost-beige px-6 py-2 rounded-2xl text-rost-beige font-black text-4xl rotate-12 bg-rost-earth/20 backdrop-blur-md shadow-lg drop-shadow-md"
      >
        SAVOUR
      </motion.div>
      <motion.div
        style={{ opacity: skipOpacity }}
        className="absolute top-12 left-10 z-30 border-4 border-rost-beige px-6 py-2 rounded-2xl text-rost-beige font-black text-4xl -rotate-12 bg-rost-earth/20 backdrop-blur-md shadow-lg drop-shadow-md"
      >
        PASS
      </motion.div>
      <div className="h-full w-full bg-card rounded-4xl overflow-hidden shadow-2xl border border-border flex flex-col group">
        {/* Image Section */}
        <div className="relative h-[68%] w-full overflow-hidden">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rost-earth via-transparent to-transparent opacity-90" />
          <div className="absolute bottom-6 left-6 right-6">
            <Badge className="bg-rost-terracotta hover:bg-rost-terracotta text-white border-none mb-3 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {recipe.category}
            </Badge>
            <h2 className="text-3xl font-display font-black text-white leading-none tracking-tighter">
              {recipe.title}
            </h2>
          </div>
        </div>
        {/* Info Section */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-card">
          <p className="text-muted-foreground line-clamp-2 text-base leading-snug">
            {recipe.description}
          </p>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-rost-earth/40 pt-4 border-t border-border">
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
              className="flex-1 h-14 rounded-2xl bg-rost-beige/30 hover:bg-rost-clay/10 text-rost-clay flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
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
              <span className="hidden sm:inline">SAVOUR</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}