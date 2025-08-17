import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { GalleryImage } from "@shared/schema";

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" data-testid="gallery-grid">
        {images.map((image) => (
          <div 
            key={image.id}
            className="aspect-square overflow-hidden rounded-2xl hover-scale cursor-pointer group"
            onClick={() => setSelectedImage(image)}
            data-testid={`gallery-image-${image.id}`}
          >
            <img 
              src={image.imageUrl} 
              alt={image.caption || "Gallery image"}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
          </div>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none" data-testid="gallery-lightbox">
          {selectedImage && (
            <div className="relative">
              <img 
                src={selectedImage.imageUrl} 
                alt={selectedImage.caption || "Gallery image"}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg" 
              />
              {selectedImage.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-4 rounded-b-lg">
                  <p className="text-center" data-testid="gallery-image-caption">
                    {selectedImage.caption}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
