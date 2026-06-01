import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Clock, 
  ChefHat, 
  Heart, 
  Utensils, 
  CheckCircle2,
  Share2
} from 'lucide-react';
import { MOCK_RECIPES } from '@shared/mock-data';
import { usePlatePalateStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AppLayout } from '@/components/layout/AppLayout';
import { Header } from '@/components/Header';
export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = MOCK_RECIPES.find((r) => r.id === id);
  const likedRecipeIds = usePlatePalateStore((s) => s.likedRecipeIds);
  const likeRecipe = usePlatePalateStore((s) => s.likeRecipe);
  const unlikeRecipe = usePlatePalateStore((s) => s.unlikeRecipe);
  const isSaved = id ? likedRecipeIds.includes(id) : false;
  if (!recipe) {
    return (
      <AppLayout container>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Recipe not found</h2>
          <Button onClick={() => navigate('/')} className="mt-4">Go Back</Button>
        </div>
      </AppLayout>
    );
  }
  const toggleSave = () => {
    if (isSaved) unlikeRecipe(recipe.id);
    else likeRecipe(recipe.id);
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
          {/* Hero Section */}
          <div className="relative group">
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 left-4 z-10 rounded-full bg-background/80 backdrop-blur hover:bg-background"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="aspect-video w-full overflow-hidden rounded-3xl shadow-xl border border-border">
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full bg-background/80 backdrop-blur hover:bg-background"
              >
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                variant={isSaved ? "default" : "secondary"}
                size="icon"
                className={`rounded-full bg-background/80 backdrop-blur hover:bg-background ${isSaved ? 'text-primary-orange' : ''}`}
                onClick={toggleSave}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </Button>
            </div>
          </div>
          {/* Title & Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-primary-orange/10 text-primary-orange border-primary-orange/20 px-3 py-1">
                {recipe.category}
              </Badge>
              <Badge variant="outline" className="bg-secondary px-3 py-1">
                {recipe.cuisine}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              {recipe.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {recipe.description}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border">
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-secondary/50">
              <Clock className="w-5 h-5 mb-2 text-primary-orange" />
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Time</span>
              <span className="font-semibold">{recipe.cookingTime}</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-secondary/50">
              <ChefHat className="w-5 h-5 mb-2 text-primary-orange" />
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Level</span>
              <span className="font-semibold capitalize">{recipe.difficulty}</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-secondary/50">
              <Utensils className="w-5 h-5 mb-2 text-primary-orange" />
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Servings</span>
              <span className="font-semibold">2-4 People</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-secondary/50">
              <CheckCircle2 className="w-5 h-5 mb-2 text-primary-orange" />
              <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Health</span>
              <span className="font-semibold">Vibrant</span>
            </div>
          </div>
          {/* Content Grid */}
          <div className="grid md:grid-cols-3 gap-12 pt-4">
            {/* Ingredients */}
            <div className="md:col-span-1 space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                Ingredients
              </h3>
              <ul className="space-y-4">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 group cursor-pointer">
                    <Checkbox id={`ing-${idx}`} className="mt-1" />
                    <Label
                      htmlFor={`ing-${idx}`}
                      className="text-base font-medium leading-tight group-hover:text-primary-orange transition-colors cursor-pointer"
                    >
                      {item}
                    </Label>
                  </li>
                ))}
              </ul>
            </div>
            {/* Instructions */}
            <div className="md:col-span-2 space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                Instructions
              </h3>
              <div className="space-y-8">
                {recipe.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-6 relative">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-orange text-white flex items-center justify-center font-bold text-sm z-10">
                      {idx + 1}
                    </div>
                    {idx !== recipe.instructions.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-px bg-border -ml-[0.5px]" />
                    )}
                    <div className="flex-1 pb-4">
                      <p className="text-foreground leading-relaxed text-lg">
                        {step}
                      </p>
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