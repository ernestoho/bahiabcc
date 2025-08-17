import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  const socialLinks = [
    { icon: Instagram, href: `https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`, label: "Instagram" },
    { icon: Facebook, href: `https://facebook.com/${CONTACT_INFO.facebook}`, label: "Facebook" },
  ];

  const quickLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/events", label: "Events" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
    { href: "/reservations", label: "Private Events" },
  ];

  return (
    <footer className="bg-charcoal text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4" data-testid="footer-brand">Bahía Beach Club</h3>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md" data-testid="footer-description">
              Experience the perfect blend of Caribbean hospitality, international cuisine, and beachfront luxury in the heart of Cabarete.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-aqua hover:bg-cyan-600 rounded-full flex items-center justify-center transition-colors"
                  data-testid={`social-link-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-quicklinks-title">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-coral transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-contact-title">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2" data-testid="footer-phone">
                <Phone className="w-4 h-4 text-coral" />
                {CONTACT_INFO.phone}
              </li>
              <li className="flex items-center gap-2" data-testid="footer-email">
                <Mail className="w-4 h-4 text-coral" />
                {CONTACT_INFO.email}
              </li>
              <li className="flex items-center gap-2" data-testid="footer-address">
                <MapPin className="w-4 h-4 text-coral" />
                {CONTACT_INFO.address}
              </li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0" data-testid="footer-copyright">
            © 2024 Bahía Beach Club. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-coral transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-coral transition-colors" data-testid="footer-terms">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
