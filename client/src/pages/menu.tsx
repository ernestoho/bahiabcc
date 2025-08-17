import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import MenuItemCard from "@/components/menu-item-card";
import { useMenu } from "@/hooks/use-menu";
import { MENU_CATEGORIES } from "@/lib/constants";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');
  const { data: menuItems, isLoading } = useMenu(activeCategory);

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-charcoal mb-4" data-testid="menu-page-title">
            Our Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="menu-page-description">
            Discover our carefully crafted dishes inspired by Caribbean flavors and international cuisine
          </p>
          <div className="w-24 h-1 bg-aqua mx-auto mt-6"></div>
        </div>
        
        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="menu-categories">
          {MENU_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === category.id
                  ? 'bg-aqua text-white hover:bg-cyan-600'
                  : 'bg-gray-200 text-charcoal hover:bg-aqua hover:text-white'
              }`}
              data-testid={`category-button-${category.id}`}
            >
              {category.name}
            </Button>
          ))}
        </div>
        
        {/* Menu Items Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl card-shadow overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <div className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="menu-items-grid">
            {menuItems?.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {!isLoading && (!menuItems || menuItems.length === 0) && (
          <div className="text-center py-12" data-testid="menu-empty-state">
            <p className="text-xl text-gray-500">No items available in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
