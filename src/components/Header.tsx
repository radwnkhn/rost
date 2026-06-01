import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Bookmark, SlidersHorizontal } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { usePlatePalateStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Recipe } from '@shared/types';
export function Header() {
  const location = useLocation();
  const userId = usePlatePalateStore((s) => s.userId);
  const { data: savedRecipes } = useQuery({
    queryKey: ['saved-recipes', userId],
    queryFn: () => api<Recipe[]>(`/api/saved-recipes?userId=${userId}`),
    staleTime: 30000,
    enabled: !!userId,
  });
  const count = savedRecipes?.length || 0;
  const isSavedActive = location.pathname === '/saved';
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="text-rost-earth hover:text-rost-terracotta">
               <SlidersHorizontal className="w-5 h-5" />
            </SidebarTrigger>
            <Link to="/" className="flex items-center gap-2 group ml-1">
              <div className="p-2 rounded-xl bg-rost-terracotta text-white group-hover:rotate-6 transition-transform shadow-button-glow">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-2xl font-display font-black text-rost-gradient tracking-tighter">
                Rost
              </span>
            </Link>
          </div>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              asChild
              className={cn(
                "hidden sm:flex items-center gap-2 relative rounded-full px-4 h-10 transition-all",
                isSavedActive ? "bg-accent text-rost-terracotta font-bold shadow-sm" : "hover:bg-accent text-muted-foreground"
              )}
            >
              <Link to="/saved">
                <Bookmark className={cn("w-4 h-4", isSavedActive && "fill-current")} />
                <span>Collection</span>
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rost-terracotta text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background animate-fade-in">
                    {count}
                  </span>
                )}
              </Link>
            </Button>
            <ThemeToggle className="relative top-0 right-0 text-rost-earth" />
            <Button
              variant="ghost"
              size="icon"
              asChild
              className={cn(
                "sm:hidden relative rounded-full h-10 w-10",
                isSavedActive ? "bg-accent text-rost-terracotta" : "text-muted-foreground"
              )}
            >
              <Link to="/saved">
                <Bookmark className={cn("w-5 h-5", isSavedActive && "fill-current")} />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rost-terracotta text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-background">
                    {count}
                  </span>
                )}
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}