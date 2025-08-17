import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <Card className="bg-white rounded-2xl card-shadow overflow-hidden hover-scale group" data-testid={`menu-item-${item.id}`}>
      <div className="relative">
        <img 
          src={item.imageUrl} 
          alt={item.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        {item.isSignature && (
          <Badge className="absolute top-3 right-3 bg-coral text-white" data-testid="badge-signature">
            Signature
          </Badge>
        )}
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-charcoal" data-testid={`menu-item-name-${item.id}`}>
            {item.name}
          </h3>
        </div>
        <p className="text-gray-600 mb-4 leading-relaxed" data-testid={`menu-item-description-${item.id}`}>
          {item.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-aqua" data-testid={`menu-item-price-${item.id}`}>
            ${item.price}
          </span>
          <Button 
            variant="ghost" 
            size="icon"
            className="text-sunset hover:text-orange-600 transition-colors"
            data-testid={`button-favorite-${item.id}`}
          >
            <Heart className="w-6 h-6" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
