import HeroSection from "@/components/hero-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useMenu } from "@/hooks/use-menu";
import { useEvents } from "@/hooks/use-events";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredItems, isLoading: menuLoading } = useMenu();
  const { data: upcomingEvents, isLoading: eventsLoading } = useEvents();

  const signatureItems = featuredItems?.filter(item => item.isSignature).slice(0, 3) || [];
  const nextEvents = upcomingEvents?.slice(0, 2) || [];

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Featured Menu Preview */}
      <section id="menu-preview" className="py-20 bg-white" data-testid="menu-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4" data-testid="featured-menu-title">
              Signature Dishes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="featured-menu-description">
              Discover our carefully crafted dishes inspired by Caribbean flavors
            </p>
            <div className="w-24 h-1 bg-aqua mx-auto mt-6"></div>
          </div>
          
          {menuLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full mb-4" />
                    <Skeleton className="h-8 w-1/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {signatureItems.map((item) => (
                <Card key={item.id} className="bg-white rounded-2xl card-shadow overflow-hidden hover-scale group" data-testid={`featured-item-${item.id}`}>
                  <div className="relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <Badge className="absolute top-3 right-3 bg-coral text-white">
                      Signature
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-charcoal mb-2" data-testid={`featured-item-name-${item.id}`}>
                      {item.name}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm" data-testid={`featured-item-description-${item.id}`}>
                      {item.description}
                    </p>
                    <span className="text-2xl font-bold text-aqua" data-testid={`featured-item-price-${item.id}`}>
                      ${item.price}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link href="/menu">
              <Button className="bg-aqua hover:bg-cyan-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover-scale" data-testid="button-view-full-menu">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20 bg-sandy" data-testid="events-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4" data-testid="upcoming-events-title">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="upcoming-events-description">
              Join us for unforgettable beach parties and live music
            </p>
            <div className="w-24 h-1 bg-sunset mx-auto mt-6"></div>
          </div>
          
          {eventsLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-64 w-full" />
                  <CardContent className="p-8">
                    <Skeleton className="h-6 w-1/2 mb-4" />
                    <Skeleton className="h-8 w-3/4 mb-3" />
                    <Skeleton className="h-4 w-full mb-6" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {nextEvents.map((event) => (
                <Card key={event.id} className="bg-white rounded-3xl overflow-hidden card-shadow hover-scale group" data-testid={`upcoming-event-${event.id}`}>
                  <img 
                    src={event.imageUrl} 
                    alt={event.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Badge className="bg-coral text-white">
                        {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long' })}
                      </Badge>
                      <span className="text-gray-500">
                        {new Date(event.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-charcoal mb-3" data-testid={`upcoming-event-title-${event.id}`}>
                      {event.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed" data-testid={`upcoming-event-description-${event.id}`}>
                      {event.description.substring(0, 120)}...
                    </p>
                    <Link href="/events">
                      <Button className="bg-sunset hover:bg-orange-600 text-white font-semibold" data-testid={`button-learn-more-${event.id}`}>
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link href="/events">
              <Button className="bg-sunset hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover-scale" data-testid="button-view-all-events">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-aqua to-deep-teal" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="cta-title">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="cta-description">
            Book your table today and discover why Bahía Beach Club is Cabarete's premier beachfront destination.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservations">
              <Button className="bg-sunset hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover-scale" data-testid="button-cta-reserve">
                Make Reservation
              </Button>
            </Link>
            <Link href="/menu">
              <Button 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-4 rounded-full text-lg font-semibold hover-scale"
                data-testid="button-cta-explore"
              >
                Explore Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
