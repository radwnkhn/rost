import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Bookmark } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { usePlatePalateStore } from '@/lib/store';
import { cn } from '@/lib/utils';
export function Header() {
  const location = useLocation();
  const likedRecipeIds = usePlatePalateStore((s) => s.likedRecipeIds);
  const count = likedRecipeIds.length;
  const isSavedActive = location.pathname === '/saved';
  return (
    <header className="sticky top-0 z-50 w-full border-b border-subtle-grey/30 bg-background/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="lg:hidden" />
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-primary-orange text-white group-hover:scale-110 transition-transform shadow-button-glow">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold text-gradient-primary-orange tracking-tight">
                PlatePalate
              </span>
            </Link>
          </div>
          <nav className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              asChild 
              className={cn(
                "hidden sm:flex items-center gap-2 relative rounded-full px-4 h-10 transition-all",
                isSavedActive ? "bg-accent text-primary-orange font-bold" : "hover:bg-accent"
              )}
            >
              <Link to="/saved">
                <Bookmark className={cn("w-4 h-4", isSavedActive && "fill-current")} />
                <span>Collection</span>
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-orange text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background animate-fade-in">
                    {count}
                  </span>
                )}
              </Link>
            </Button>
            <ThemeToggle className="relative top-0 right-0" />
            <Button 
              variant="ghost" 
              size="icon" 
              asChild
              className={cn(
                "sm:hidden relative rounded-full h-10 w-10",
                isSavedActive ? "bg-accent text-primary-orange" : ""
              )}
            >
              <Link to="/saved">
                <Bookmark className={cn("w-5 h-5", isSavedActive && "fill-current")} />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-orange text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-background">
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