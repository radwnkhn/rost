import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Bookmark, Menu } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-subtle-grey/30 bg-background/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="lg:hidden" />
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-primary-orange text-white group-hover:scale-110 transition-transform">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold text-gradient-primary-orange tracking-tight">
                PlatePalate
              </span>
            </Link>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:flex items-center gap-2">
              <Link to="/saved">
                <Bookmark className="w-4 h-4" />
                <span>Saved</span>
              </Link>
            </Button>
            <ThemeToggle className="relative top-0 right-0" />
            <Button variant="ghost" size="icon" className="sm:hidden">
              <Link to="/saved">
                <Bookmark className="w-5 h-5" />
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}