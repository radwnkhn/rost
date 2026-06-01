import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  Clock,
  ChefHat,
  Heart,
  Utensils,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usePlatePalateStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
import { api } from '@/lib/api-client';
import { Recipe } from '@shared/types';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userId = usePlatePalateStore(s => s.userId);
  const { data: recipe, isLoading, error } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () => api<Recipe>(`/api/recipes/${id}`),
    enabled: !!id,
  });
  const { data: savedRecipes } = useQuery({
    queryKey: ['saved-recipes', userId],
    queryFn: () => api<Recipe[]>(`/api/saved-recipes?userId=${userId}`),
    enabled: !!userId,
  });
  const isSaved = savedRecipes?.some(r => r.id === id);
  const likeMutation = useMutation({
    mutationFn: (action: 'like' | 'unlike') =>
      api(`/api/recipes/${id}/action`, {
        method: 'POST',
        body: JSON.stringify({ userId, action }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-recipes', userId] });
      toast.success(isSaved ? "Removed from collection" : "Saved to collection");
    }
  });
  if (isLoading) {
    return (
      <AppLayout>
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
          <Skeleton className="w-full aspect-video rounded-3xl" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-6 w-full" />
          </div>
        </div>
      </AppLayout>
    );
  }
  if (error || !recipe) {
    return (
      <AppLayout container>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Recipe not found</h2>
          <Button onClick={() => navigate('/')} className="mt-4 rounded-full">Go Back</Button>
        </div>
      </AppLayout>
    );
  }
  const toggleSave = () => {
    likeMutation.mutate(isSaved ? 'unlike' : 'like');
  };
  return (
    <AppLayout>
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="relative group">
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 left-4 z-10 rounded-full bg-background/80 backdrop-blur hover:bg-background border border-border"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="aspect-video w-full overflow-hidden rounded-4xl shadow-xl border border-border">
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant={isSaved ? "default" : "secondary"}
                size="icon"
                disabled={likeMutation.isPending}
                className={`rounded-full bg-background/80 backdrop-blur hover:bg-background border border-border ${isSaved ? 'text-rost-terracotta' : ''}`}
                onClick={toggleSave}
              >
                {likeMutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                )}
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-rost-terracotta/10 text-rost-terracotta border-rost-terracotta/20 px-3 py-1 font-bold">
                {recipe.category}
              </Badge>
              <Badge variant="outline" className="bg-secondary px-3 py-1 font-bold">
                {recipe.cuisine}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-black text-foreground tracking-tighter">
              {recipe.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl font-medium">
              {recipe.description}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border">
            <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-secondary/30">
              <Clock className="w-5 h-5 mb-2 text-rost-terracotta" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Time</span>
              <span className="font-bold text-rost-earth">{recipe.cookingTime}</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-secondary/30">
              <ChefHat className="w-5 h-5 mb-2 text-rost-olive" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Level</span>
              <span className="font-bold capitalize text-rost-earth">{recipe.difficulty}</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-secondary/30">
              <Utensils className="w-5 h-5 mb-2 text-rost-clay" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Servings</span>
              <span className="font-bold text-rost-earth">2-4 People</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-secondary/30">
              <CheckCircle2 className="w-5 h-5 mb-2 text-rost-olive" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Health</span>
              <span className="font-bold text-rost-earth">Vibrant</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-12 pt-4">
            <div className="md:col-span-1 space-y-6">
              <h3 className="text-xl font-black text-rost-earth uppercase tracking-tight">Ingredients</h3>
              <ul className="space-y-4">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 group cursor-pointer">
                    <Checkbox id={`ing-${idx}`} className="mt-1 border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta" />
                    <Label
                      htmlFor={`ing-${idx}`}
                      className="text-base font-medium leading-tight group-hover:text-rost-terracotta transition-colors cursor-pointer"
                    >
                      {item}
                    </Label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 space-y-6">
              <h3 className="text-xl font-black text-rost-earth uppercase tracking-tight">Instructions</h3>
              <div className="space-y-8">
                {recipe.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-6 relative">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rost-terracotta text-white flex items-center justify-center font-bold text-sm z-10 shadow-button-glow">
                      {idx + 1}
                    </div>
                    {idx !== recipe.instructions.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-px bg-border -ml-[0.5px]" />
                    )}
                    <div className="flex-1 pb-4">
                      <p className="text-foreground leading-relaxed text-lg font-medium">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}