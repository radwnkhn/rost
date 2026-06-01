import React from "react";
import { Filter, ChefHat, Clock, Salad, Globe } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
export function AppSidebar(): JSX.Element {
  return (
    <Sidebar className="border-r border-border bg-background">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-rost-terracotta text-white">
            <Filter className="w-4 h-4" />
          </div>
          <span className="font-display font-black text-lg tracking-tighter text-rost-earth">Discovery Filters</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
          <div className="space-y-8 py-6 px-6">
            {/* Cuisine Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" /> Cuisine
              </SidebarGroupLabel>
              <div className="space-y-3">
                {['Italian', 'Mexican', 'Asian', 'American', 'Mediterranean'].map((item) => (
                  <div key={item} className="flex items-center space-x-3 group cursor-pointer">
                    <Checkbox id={`cuisine-${item}`} className="border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta" />
                    <Label htmlFor={`cuisine-${item}`} className="text-sm font-bold text-rost-earth/80 cursor-pointer group-hover:text-rost-terracotta transition-colors">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            {/* Diet Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Salad className="w-3.5 h-3.5" /> Dietary
              </SidebarGroupLabel>
              <div className="space-y-3">
                {['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto'].map((item) => (
                  <div key={item} className="flex items-center space-x-3 group cursor-pointer">
                    <Checkbox id={`diet-${item}`} className="border-rost-terracotta/30 data-[state=checked]:bg-rost-terracotta data-[state=checked]:border-rost-terracotta" />
                    <Label htmlFor={`diet-${item}`} className="text-sm font-bold text-rost-earth/80 cursor-pointer group-hover:text-rost-terracotta transition-colors">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            {/* Time Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> Cooking Time
              </SidebarGroupLabel>
              <div className="space-y-4">
                <Slider defaultValue={[60]} max={120} step={5} className="py-2" />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-black tracking-tighter">
                  <span>Under 15m</span>
                  <span>120m+</span>
                </div>
              </div>
            </SidebarGroup>
            {/* Difficulty Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-rost-earth/60 font-black uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2">
                <ChefHat className="w-3.5 h-3.5" /> Difficulty
              </SidebarGroupLabel>
              <SidebarMenu>
                {['Easy', 'Medium', 'Hard'].map((level) => (
                  <SidebarMenuItem key={level}>
                    <SidebarMenuButton className="hover:bg-rost-beige/40 rounded-xl font-bold text-rost-earth">
                      <span>{level}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </div>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
}