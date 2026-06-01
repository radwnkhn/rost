import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, X, Clock, Flame } from 'lucide-react';
import { Recipe } from '@shared/types';
import { Badge } from '@/components/ui/badge';
interface RecipeCardProps {
  recipe: Recipe;
  onLike: () => void;
  onSkip: () => void;
}
export function RecipeCard({ recipe, onLike, onSkip }: RecipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const skipOpacity = useTransform(x, [-150, -50], [1, 0]);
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
      className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] cursor-grab active:cursor-grabbing select-none"
    >
      {/* Action Overlays */}
      <motion.div 
        style={{ opacity: likeOpacity }}
        className="absolute top-8 right-8 z-20 border-4 border-success-green px-4 py-2 rounded-xl text-success-green font-bold text-2xl rotate-12"
      >
        DELICIOUS
      </motion.div>
      <motion.div 
        style={{ opacity: skipOpacity }}
        className="absolute top-8 left-8 z-20 border-4 border-destructive-red px-4 py-2 rounded-xl text-destructive-red font-bold text-2xl -rotate-12"
      >
        NEXT
      </motion.div>
      <div className="h-full bg-card rounded-3xl overflow-hidden shadow-2xl border border-border flex flex-col">
        {/* Image Section */}
        <div className="relative h-[65%] w-full">
          <img 
            src={recipe.imageUrl} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div className="space-y-1">
              <Badge className="bg-primary-orange text-white border-none">
                {recipe.category}
              </Badge>
              <h2 className="text-2xl font-bold text-white leading-tight">
                {recipe.title}
              </h2>
            </div>
          </div>
        </div>
        {/* Info Section */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-card">
          <p className="text-muted-foreground line-clamp-2 text-sm sm:text-base">
            {recipe.description}
          </p>
          <div className="flex items-center justify-between text-sm pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{recipe.cookingTime}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Flame className="w-4 h-4" />
              <span className="capitalize">{recipe.difficulty}</span>
            </div>
          </div>
          <div className="flex gap-4 pt-6">
            <button 
              onClick={(e) => { e.stopPropagation(); onSkip(); }}
              className="flex-1 h-14 rounded-2xl bg-secondary hover:bg-destructive/10 text-destructive flex items-center justify-center transition-colors shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onLike(); }}
              className="flex-1 h-14 rounded-2xl bg-primary-orange text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-button-glow"
            >
              <Heart className="w-6 h-6 fill-current" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}