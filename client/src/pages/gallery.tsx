import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import GalleryGrid from "@/components/gallery-grid";
import { Instagram } from "lucide-react";
import { GALLERY_CATEGORIES, CONTACT_INFO } from "@/lib/constants";
import type { GalleryImage } from "@shared/schema";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const { data: galleryImages, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ['/api/gallery', activeCategory === 'all' ? undefined : activeCategory].filter(Boolean),
  });

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages?.filter(image => image.category === activeCategory);

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-charcoal mb-4" data-testid="gallery-page-title">
            Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="gallery-page-description">
            Experience the vibrant atmosphere and stunning moments at Bahía Beach Club
          </p>
          <div className="w-24 h-1 bg-coral mx-auto mt-6"></div>
        </div>
        
        {/* Gallery Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="gallery-categories">
          {GALLERY_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                activeCategory === category.id
                  ? 'bg-coral text-white hover:bg-red-500'
                  : 'bg-gray-200 text-charcoal hover:bg-coral hover:text-white'
              }`}
              data-testid={`gallery-category-${category.id}`}
            >
              {category.name}
            </Button>
          ))}
        </div>
        
        {/* Gallery Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Skeleton key={i} className="aspect-square rounded-2xl" />
            ))}
          </div>
        ) : filteredImages && filteredImages.length > 0 ? (
          <div className="mb-12">
            <GalleryGrid images={filteredImages} />
          </div>
        ) : (
          <div className="text-center py-12 mb-12" data-testid="gallery-empty-state">
            <p className="text-xl text-gray-500">No images available in this category.</p>
          </div>
        )}
        
        {/* Instagram Follow CTA */}
        <div className="text-center bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 text-white" data-testid="instagram-cta">
          <div className="mb-4">
            <Instagram className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2" data-testid="instagram-title">
              Follow {CONTACT_INFO.instagram}
            </h3>
            <p className="text-lg opacity-90" data-testid="instagram-description">
              Stay updated with our latest events, special dishes, and beach vibes
            </p>
          </div>
          <Button 
            className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover-scale"
            onClick={() => window.open(`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`, '_blank')}
            data-testid="button-follow-instagram"
          >
            Follow on Instagram
          </Button>
        </div>
      </div>
    </div>
  );
}
