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
    <Sidebar className="border-r border-subtle-grey/30">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-subtle-grey/30">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary-orange" />
          <span className="font-display font-bold text-lg">Filters</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full px-4">
          <div className="space-y-8 py-6">
            {/* Cuisine Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-foreground font-semibold mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4" /> Cuisine
              </SidebarGroupLabel>
              <div className="space-y-3 px-2">
                {['Italian', 'Mexican', 'Asian', 'American', 'Mediterranean'].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <Checkbox id={`cuisine-${item}`} />
                    <Label htmlFor={`cuisine-${item}`} className="text-sm font-medium leading-none cursor-pointer">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            {/* Diet Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-foreground font-semibold mb-4 flex items-center gap-2">
                <Salad className="w-4 h-4" /> Dietary
              </SidebarGroupLabel>
              <div className="space-y-3 px-2">
                {['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto', 'Paleo'].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <Checkbox id={`diet-${item}`} />
                    <Label htmlFor={`diet-${item}`} className="text-sm font-medium leading-none cursor-pointer">
                      {item}
                    </Label>
                  </div>
                ))}
              </div>
            </SidebarGroup>
            {/* Time Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-foreground font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Cooking Time
              </SidebarGroupLabel>
              <div className="px-2 space-y-4">
                <Slider defaultValue={[60]} max={120} step={5} className="py-4" />
                <div className="flex justify-between text-2xs text-muted-foreground uppercase font-bold">
                  <span>0m</span>
                  <span>120m+</span>
                </div>
              </div>
            </SidebarGroup>
            {/* Difficulty Filter */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-foreground font-semibold mb-4 flex items-center gap-2">
                <ChefHat className="w-4 h-4" /> Difficulty
              </SidebarGroupLabel>
              <SidebarMenu>
                {['Easy', 'Medium', 'Hard'].map((level) => (
                  <SidebarMenuItem key={level}>
                    <SidebarMenuButton className="hover:bg-accent">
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