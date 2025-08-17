import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useCreateReservation } from "@/hooks/use-reservations";
import { RESERVATION_TIMES, PARTY_SIZES, CONTACT_INFO } from "@/lib/constants";

const reservationSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  partySize: z.string().min(1, "Please select party size"),
  specialRequests: z.string().optional(),
});

type ReservationForm = z.infer<typeof reservationSchema>;

export default function ReservationForm() {
  const { toast } = useToast();
  const createReservation = useCreateReservation();
  
  const form = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      date: "",
      time: "",
      partySize: "",
      specialRequests: "",
    },
  });

  const onSubmit = async (data: ReservationForm) => {
    try {
      // Combine date and time into a single datetime
      const [time, period] = data.time.split(' ');
      const [hours, minutes] = time.split(':');
      let hour24 = parseInt(hours);
      
      if (period === 'PM' && hour24 !== 12) {
        hour24 += 12;
      } else if (period === 'AM' && hour24 === 12) {
        hour24 = 0;
      }
      
      const dateTime = new Date(data.date);
      dateTime.setHours(hour24, parseInt(minutes), 0, 0);

      await createReservation.mutateAsync({
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        date: dateTime,
        partySize: parseInt(data.partySize),
        specialRequests: data.specialRequests || null,
      });

      toast({
        title: "Reservation Confirmed!",
        description: "We'll contact you shortly to confirm your reservation details.",
      });

      form.reset();
    } catch (error) {
      toast({
        title: "Reservation Failed",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    }
  };

  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <Card className="bg-white rounded-3xl card-shadow" data-testid="reservation-form">
      <CardContent className="p-8 md:p-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-charcoal font-semibold">Date</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        min={today}
                        className="rounded-xl border-2 focus:border-aqua"
                        data-testid="input-date"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-charcoal font-semibold">Time</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl border-2 focus:border-aqua" data-testid="select-time">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {RESERVATION_TIMES.map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="partySize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-charcoal font-semibold">Party Size</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="rounded-xl border-2 focus:border-aqua" data-testid="select-party-size">
                          <SelectValue placeholder="Select party size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {PARTY_SIZES.map((size) => (
                          <SelectItem key={size.value} value={size.value}>{size.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-charcoal font-semibold">Contact Number</FormLabel>
                    <FormControl>
                      <Input 
                        type="tel" 
                        placeholder="+1 (809) 555-0123"
                        className="rounded-xl border-2 focus:border-aqua"
                        data-testid="input-phone"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-charcoal font-semibold">Full Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Your full name"
                        className="rounded-xl border-2 focus:border-aqua"
                        data-testid="input-name"
                        {...field} 
                      />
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
                    <FormLabel className="text-charcoal font-semibold">Email Address</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="your.email@example.com"
                        className="rounded-xl border-2 focus:border-aqua"
                        data-testid="input-email"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="specialRequests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-charcoal font-semibold">Special Requests</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4} 
                      placeholder="Dietary restrictions, special occasions, seating preferences..."
                      className="rounded-xl border-2 focus:border-aqua resize-none"
                      data-testid="textarea-special-requests"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                type="submit" 
                className="flex-1 bg-sunset hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover-scale"
                disabled={createReservation.isPending}
                data-testid="button-confirm-reservation"
              >
                {createReservation.isPending ? "Confirming..." : "Confirm Reservation"}
              </Button>
              <Button 
                type="button" 
                variant="outline"
                className="px-8 py-4 border-2 border-aqua text-aqua hover:bg-aqua hover:text-white rounded-xl text-lg font-semibold"
                onClick={() => window.open(`tel:${CONTACT_INFO.phone}`)}
                data-testid="button-call-restaurant"
              >
                Call Us
              </Button>
            </div>
            
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
