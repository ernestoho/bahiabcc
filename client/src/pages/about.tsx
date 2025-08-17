import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone, Instagram, Facebook } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export default function About() {
  const contactDetails = [
    {
      icon: Clock,
      title: "Opening Hours",
      content: CONTACT_INFO.hours,
    },
    {
      icon: MapPin,
      title: "Location",
      content: CONTACT_INFO.address,
    },
    {
      icon: Phone,
      title: "Reservations",
      content: CONTACT_INFO.phone,
    },
  ];

  const socialLinks = [
    { icon: Instagram, href: `https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`, label: "Instagram" },
    { icon: Facebook, href: `https://facebook.com/${CONTACT_INFO.facebook}`, label: "Facebook" },
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-deep-teal to-aqua">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="about-title">
              About Bahía Beach Club
            </h1>
            <p className="text-xl leading-relaxed mb-8 opacity-90" data-testid="about-description">
              Nestled on the pristine shores of Cabarete Beach, Bahía Beach Club offers an unparalleled dining experience where Caribbean flavors meet international cuisine. Our vibrant atmosphere, signature cocktails, and breathtaking ocean views create the perfect setting for unforgettable moments.
            </p>
            
            <div className="space-y-6">
              {contactDetails.map((detail, index) => (
                <div key={index} className="flex items-center gap-4" data-testid={`contact-detail-${index}`}>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <detail.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold" data-testid={`contact-title-${index}`}>
                      {detail.title}
                    </h3>
                    <p className="opacity-90" data-testid={`contact-content-${index}`}>
                      {detail.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Social Media Links */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                  data-testid={`social-link-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Map Section */}
          <div className="bg-white rounded-3xl p-2 card-shadow" data-testid="map-section">
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-aqua" />
                <h3 className="font-semibold text-lg mb-2" data-testid="map-title">
                  Find Us in Cabarete
                </h3>
                <p className="text-sm" data-testid="map-description">
                  Located on the beautiful Cabarete Beach
                </p>
                <p className="text-xs text-gray-400 mt-4">
                  Interactive map integration would be implemented here
                </p>
              </div>
            </div>
            <div className="p-4">
              <Button 
                className="w-full bg-aqua hover:bg-cyan-600 text-white py-3 rounded-xl font-semibold"
                onClick={() => window.open(`https://maps.google.com?q=${encodeURIComponent(CONTACT_INFO.address)}`, '_blank')}
                data-testid="button-get-directions"
              >
                Get Directions
              </Button>
            </div>
          </div>
          
        </div>

        {/* Story Section */}
        <div className="mt-20 text-center text-white" data-testid="story-section">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Story</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed opacity-90 mb-6" data-testid="story-content">
              Born from a passion for Caribbean culture and culinary excellence, Bahía Beach Club has become Cabarete's premier beachfront destination. We blend traditional Dominican flavors with international techniques, creating dishes that celebrate the vibrant spirit of the Caribbean while satisfying global palates.
            </p>
            <p className="text-lg leading-relaxed opacity-90" data-testid="story-content-2">
              Every sunset brings new stories, every meal creates lasting memories, and every visit feels like coming home to paradise. Welcome to Bahía Beach Club, where the beach meets culinary artistry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
