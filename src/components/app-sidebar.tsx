import React from "react";
import { Filter, ChefHat, Clock, Salad, Globe, RotateCcw } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { usePlatePalateStore } from "@/lib/store";
const CUISINES = ['Italian', 'Mexican', 'Asian', 'American', 'Mediterranean', 'French', 'Indian'];
const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Salad', 'Dessert', 'Snack'];
const DIETS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto', 'Paleo'];
export function AppSidebar(): JSX.Element {
  const filters = usePlatePalateStore(s => s.filters);
  const setFilters = usePlatePalateStore(s => s.setFilters);
  const resetFilters = usePlatePalateStore(s => s.resetFilters);
  const toggleListFilter = (key: keyof Pick<typeof filters, 'cuisine' | 'category' | 'diet'>, value: string) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    setFilters({ [key]: next });
  };
  return (
    <Sidebar className="border-r border-border bg-background">
      <SidebarHeader className="h-16 flex items-center justify-between px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-rost-terracotta text-white shadow-sm">
            <Filter className="w-4 h-4" />
          </div>
          <span className="font-display font-black text-lg tracking-tighter text-rost-earth">Curation</span>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={resetFilters} 
          className="h-8 w-8 text-muted-foreground hover:text-rost-terracotta hover:bg-transparent transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
          <div className="space-y-8 py-8 px-6">
            <SidebarGroup className="p-0">
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" /> Regional Style
              </SidebarGroupLabel>
              <div className="space-y-3">
                {CUISINES.map((item) => (
                  <div key={item} className="flex items-center space-x-3 group cursor-pointer">
                    <Checkbox
                      id={`cuisine-${item}`}
                      checked={filters.cuisine.includes(item)}
                      onCheckedChange={() => toggleListFilter('cuisine', item)}
                      className="border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta"
                    />
                    <Label htmlFor={`cuisine-${item}`} className="text-sm font-bold text-rost-earth/80 cursor-pointer group-hover:text-rost-terracotta transition-colors">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            <SidebarGroup className="p-0">
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <ChefHat className="w-3.5 h-3.5" /> Course
              </SidebarGroupLabel>
              <div className="space-y-3">
                {CATEGORIES.map((item) => (
                  <div key={item} className="flex items-center space-x-3 group cursor-pointer">
                    <Checkbox
                      id={`cat-${item}`}
                      checked={filters.category.includes(item)}
                      onCheckedChange={() => toggleListFilter('category', item)}
                      className="border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta"
                    />
                    <Label htmlFor={`cat-${item}`} className="text-sm font-bold text-rost-earth/80 cursor-pointer group-hover:text-rost-terracotta transition-colors">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            <SidebarGroup className="p-0">
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Salad className="w-3.5 h-3.5" /> Dietary Profile
              </SidebarGroupLabel>
              <div className="space-y-3">
                {DIETS.map((item) => (
                  <div key={item} className="flex items-center space-x-3 group cursor-pointer">
                    <Checkbox
                      id={`diet-${item}`}
                      checked={filters.diet.includes(item)}
                      onCheckedChange={() => toggleListFilter('diet', item)}
                      className="border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta"
                    />
                    <Label htmlFor={`diet-${item}`} className="text-sm font-bold text-rost-earth/80 cursor-pointer group-hover:text-rost-terracotta transition-colors">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            <SidebarGroup className="p-0">
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> Preparation Time
              </SidebarGroupLabel>
              <div className="space-y-5">
                <Slider
                  value={[filters.maxTime]}
                  onValueChange={(val) => setFilters({ maxTime: val[0] })}
                  max={120}
                  min={10}
                  step={5}
                  className="py-2"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
                  <span className="text-rost-terracotta">Under {filters.maxTime}m</span>
                  <span>120m+</span>
                </div>
              </div>
            </SidebarGroup>
          </div>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
}