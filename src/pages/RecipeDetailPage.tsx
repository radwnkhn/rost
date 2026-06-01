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
  Loader2,
  Instagram,
  ExternalLink,
  MessageSquareQuote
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
  if (isLoading) return (
    <AppLayout><Header /><div className="max-w-4xl mx-auto px-4 py-12 space-y-8"><Skeleton className="w-full aspect-video rounded-4xl" /><Skeleton className="h-12 w-2/3" /></div></AppLayout>
  );
  if (error || !recipe) return (
    <AppLayout container><div className="text-center py-20"><h2 className="text-2xl font-bold">Recipe not found</h2><Button onClick={() => navigate('/')} className="mt-4">Go Back</Button></div></AppLayout>
  );
  return (
    <AppLayout>
      <Header />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
          <div className="relative group">
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 left-4 z-10 rounded-full bg-background/80 backdrop-blur shadow-lg border border-border"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="aspect-[21/9] w-full overflow-hidden rounded-4xl shadow-2xl border border-border">
              <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant={isSaved ? "default" : "secondary"}
                size="icon"
                disabled={likeMutation.isPending}
                className={`rounded-full bg-background/80 backdrop-blur hover:bg-background border border-border ${isSaved ? 'text-rost-terracotta' : ''}`}
                onClick={() => likeMutation.mutate(isSaved ? 'unlike' : 'like')}
              >
                {likeMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />}
              </Button>
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-rost-terracotta/10 text-rost-terracotta">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-lg font-black text-rost-earth tracking-tight">{recipe.authorHandle}</span>
                <Button variant="outline" size="sm" className="rounded-full h-8 px-4 text-xs font-bold border-rost-terracotta text-rost-terracotta hover:bg-rost-terracotta hover:text-white">Follow</Button>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-black text-foreground tracking-tighter leading-tight">{recipe.title}</h1>
              <p className="text-xl text-muted-foreground font-medium italic">"{recipe.description}"</p>
            </div>
            <div className="flex-shrink-0">
              <Button asChild className="btn-rost-terracotta rounded-full h-12 px-6 font-bold">
                <a href={recipe.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  View Original Post <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-border">
            <div className="p-6 rounded-4xl bg-rost-beige/20 flex flex-col items-center text-center space-y-2">
              <Clock className="w-6 h-6 text-rost-terracotta" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Active Time</span>
              <span className="text-xl font-bold text-rost-earth">{recipe.cookingTime}</span>
            </div>
            <div className="p-6 rounded-4xl bg-rost-olive/10 flex flex-col items-center text-center space-y-2">
              <ChefHat className="w-6 h-6 text-rost-olive" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Skill Level</span>
              <span className="text-xl font-bold text-rost-earth capitalize">{recipe.difficulty}</span>
            </div>
            <div className="p-6 rounded-4xl bg-rost-clay/10 flex flex-col items-center text-center space-y-2">
              <Utensils className="w-6 h-6 text-rost-clay" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Yield</span>
              <span className="text-xl font-bold text-rost-earth">{recipe.servings}</span>
            </div>
            <div className="p-6 rounded-4xl bg-secondary/40 flex flex-col items-center text-center space-y-2">
              <CheckCircle2 className="w-6 h-6 text-rost-olive" />
              <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Pantry Check</span>
              <span className="text-xl font-bold text-rost-earth">Ready</span>
            </div>
          </div>
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-black text-rost-earth flex items-center gap-3">
                  <span className="w-8 h-1 bg-rost-terracotta rounded-full" /> Ingredients
                </h3>
                <ul className="space-y-4">
                  {recipe.ingredients.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group cursor-pointer">
                      <Checkbox id={`i-${idx}`} className="mt-1 border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta" />
                      <Label htmlFor={`i-${idx}`} className="text-lg font-medium leading-snug group-hover:text-rost-terracotta transition-colors">{item}</Label>
                    </li>
                  ))}
                </ul>
              </div>
              {recipe.notes && (
                <div className="p-8 rounded-4xl bg-rost-beige/30 border border-rost-beige/50 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                    <MessageSquareQuote className="w-12 h-12" />
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-rost-clay mb-3">Scraper's Insight</h4>
                  <p className="text-rost-earth font-medium leading-relaxed italic">{recipe.notes}</p>
                </div>
              )}
            </div>
            <div className="lg:col-span-8 space-y-8">
              <h3 className="text-2xl font-black text-rost-earth flex items-center gap-3">
                <span className="w-8 h-1 bg-rost-olive rounded-full" /> Instructions
              </h3>
              <div className="space-y-12">
                {recipe.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-8 relative group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border-2 border-rost-terracotta text-rost-terracotta flex items-center justify-center font-black text-lg shadow-xl group-hover:bg-rost-terracotta group-hover:text-white transition-all">
                      {idx + 1}
                    </div>
                    {idx !== recipe.instructions.length - 1 && (
                      <div className="absolute left-6 top-12 bottom-[-48px] w-0.5 bg-gradient-to-b from-rost-terracotta/40 to-transparent" />
                    )}
                    <div className="flex-1 pb-4">
                      <p className="text-xl text-foreground font-medium leading-relaxed tracking-tight">{step}</p>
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