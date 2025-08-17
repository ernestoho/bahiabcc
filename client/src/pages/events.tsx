import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import EventCard from "@/components/event-card";
import { useEvents, useCreateEventRsvp } from "@/hooks/use-events";
import { useToast } from "@/hooks/use-toast";
import type { Event } from "@shared/schema";

const rsvpSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().optional(),
});

type RsvpForm = z.infer<typeof rsvpSchema>;

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isRsvpModalOpen, setIsRsvpModalOpen] = useState(false);
  const { data: events, isLoading } = useEvents();
  const { toast } = useToast();
  const createRsvp = useCreateEventRsvp();

  const form = useForm<RsvpForm>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    },
  });

  const handleRsvp = (eventId: string) => {
    const event = events?.find(e => e.id === eventId);
    if (event) {
      setSelectedEvent(event);
      setIsRsvpModalOpen(true);
    }
  };

  const handleShare = async (event: Event) => {
    const shareData = {
      title: `${event.title} - Bahía Beach Club`,
      text: event.description,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
        toast({
          title: "Link copied to clipboard",
          description: "Share this event with your friends!",
        });
      }
    } else {
      navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
      toast({
        title: "Link copied to clipboard",
        description: "Share this event with your friends!",
      });
    }
  };

  const onSubmitRsvp = async (data: RsvpForm) => {
    if (!selectedEvent) return;

    try {
      await createRsvp.mutateAsync({
        eventId: selectedEvent.id,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone || undefined,
      });

      toast({
        title: "RSVP Confirmed!",
        description: "We'll send you event details via email.",
      });

      setIsRsvpModalOpen(false);
      form.reset();
    } catch (error) {
      toast({
        title: "RSVP Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-sandy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-charcoal mb-4" data-testid="events-page-title">
            Upcoming Events
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="events-page-description">
            Join us for unforgettable beach parties, live music, and special celebrations
          </p>
          <div className="w-24 h-1 bg-sunset mx-auto mt-6"></div>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden card-shadow">
                <Skeleton className="h-64 w-full" />
                <div className="p-8">
                  <Skeleton className="h-6 w-1/2 mb-4" />
                  <Skeleton className="h-8 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-6" />
                  <div className="flex gap-3">
                    <Skeleton className="h-10 flex-1" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="events-grid">
            {events?.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onRsvp={handleRsvp}
                onShare={handleShare}
              />
            ))}
          </div>
        )}

        {!isLoading && (!events || events.length === 0) && (
          <div className="text-center py-12" data-testid="events-empty-state">
            <p className="text-xl text-gray-500">No upcoming events at the moment.</p>
            <p className="text-gray-500 mt-2">Check back soon for exciting new events!</p>
          </div>
        )}
      </div>

      {/* RSVP Modal */}
      <Dialog open={isRsvpModalOpen} onOpenChange={setIsRsvpModalOpen}>
        <DialogContent className="max-w-md" data-testid="rsvp-modal">
          <DialogHeader>
            <DialogTitle data-testid="rsvp-modal-title">RSVP for {selectedEvent?.title}</DialogTitle>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmitRsvp)} className="space-y-4">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your full name" data-testid="rsvp-input-name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="customerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="your.email@example.com" data-testid="rsvp-input-email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number (Optional)</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+1 (809) 555-0123" data-testid="rsvp-input-phone" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full bg-sunset hover:bg-orange-600 text-white"
                disabled={createRsvp.isPending}
                data-testid="button-confirm-rsvp"
              >
                {createRsvp.isPending ? "Confirming..." : "Confirm RSVP"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
