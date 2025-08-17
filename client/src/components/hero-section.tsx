import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('#menu-preview');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Beachfront restaurant with ocean view" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="absolute inset-0 gradient-overlay z-10"></div>
      
      <div className="relative z-20 text-center text-white px-4 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-float" data-testid="hero-title">
            Bahía Beach Club
          </h1>
          <p className="text-xl md:text-2xl font-light mb-2" data-testid="hero-location">Cabarete</p>
          <div className="w-24 h-1 bg-coral mx-auto mb-6"></div>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" data-testid="hero-tagline">
            Signature Dishes, Curated Cocktails & Vibrant Atmosphere
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/menu">
            <Button 
              className="bg-sunset hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover-scale"
              data-testid="button-explore-menu"
            >
              Explore Menu
            </Button>
          </Link>
          <Link href="/reservations">
            <Button 
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-4 rounded-full text-lg font-semibold hover-scale"
              data-testid="button-reserve-table"
            >
              Reserve Table
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <button onClick={scrollToNextSection} data-testid="button-scroll-down">
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
