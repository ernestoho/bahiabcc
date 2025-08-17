import ReservationForm from "@/components/reservation-form";
import { CONTACT_INFO } from "@/lib/constants";

export default function Reservations() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-aqua to-deep-teal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4" data-testid="reservations-title">
            Reserve Your Table
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto" data-testid="reservations-description">
            Book your beachfront dining experience and let us create unforgettable memories
          </p>
        </div>
        
        <ReservationForm />

        {/* Contact Alternative */}
        <div className="mt-12 text-center text-white" data-testid="contact-alternative">
          <h3 className="text-xl font-semibold mb-4">Prefer to Call?</h3>
          <p className="text-white/90 mb-4">
            Our reservations team is available to assist you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              data-testid="link-call-restaurant"
            >
              {CONTACT_INFO.phone}
            </a>
            <a 
              href={`mailto:${CONTACT_INFO.email}`}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              data-testid="link-email-restaurant"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>

        {/* Hours */}
        <div className="mt-8 text-center text-white/80" data-testid="restaurant-hours">
          <p className="text-sm">Open {CONTACT_INFO.hours}</p>
        </div>
      </div>
    </div>
  );
}
