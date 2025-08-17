import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Share2, Calendar } from "lucide-react";
import { format } from "date-fns";
import type { Event } from "@shared/schema";

interface EventCardProps {
  event: Event;
  onRsvp: (eventId: string) => void;
  onShare: (event: Event) => void;
}

export default function EventCard({ event, onRsvp, onShare }: EventCardProps) {
  const isUpcoming = new Date(event.date) > new Date();
  const eventDate = new Date(event.date);
  
  const formatEventDate = () => {
    const now = new Date();
    const diffInDays = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Tomorrow";
    if (diffInDays <= 7) return `This ${format(eventDate, 'EEEE')}`;
    if (diffInDays <= 14) return `Next ${format(eventDate, 'EEEE')}`;
    return format(eventDate, 'MMMM d, yyyy');
  };

  return (
    <Card className="bg-white rounded-3xl overflow-hidden card-shadow hover-scale group" data-testid={`event-card-${event.id}`}>
      <div className="relative">
        <img 
          src={event.imageUrl} 
          alt={event.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge className="bg-coral text-white" data-testid={`event-date-badge-${event.id}`}>
            {formatEventDate()}
          </Badge>
          <span className="text-gray-500" data-testid={`event-time-${event.id}`}>
            {format(eventDate, 'h:mm a')}
            {event.endDate && ` - ${format(new Date(event.endDate), 'h:mm a')}`}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-charcoal mb-3" data-testid={`event-title-${event.id}`}>
          {event.title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed" data-testid={`event-description-${event.id}`}>
          {event.description}
        </p>
        {event.maxAttendees && (
          <div className="mb-4 text-sm text-gray-500" data-testid={`event-attendance-${event.id}`}>
            {event.currentAttendees || 0} / {event.maxAttendees} attending
          </div>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            className="flex-1 bg-sunset hover:bg-orange-600 text-white font-semibold"
            onClick={() => onRsvp(event.id)}
            disabled={!isUpcoming}
            data-testid={`button-rsvp-${event.id}`}
          >
            <Calendar className="w-4 h-4 mr-2" />
            {isUpcoming ? 'RSVP Now' : 'Event Passed'}
          </Button>
          <Button 
            variant="outline"
            className="border-2 border-aqua text-aqua hover:bg-aqua hover:text-white font-semibold"
            onClick={() => onShare(event)}
            data-testid={`button-share-${event.id}`}
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
