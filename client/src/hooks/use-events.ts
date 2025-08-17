import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Event, EventRsvp, InsertEventRsvp } from "@shared/schema";

export function useEvents() {
  return useQuery<Event[]>({
    queryKey: ['/api/events'],
  });
}

export function useEvent(id: string) {
  return useQuery<Event>({
    queryKey: ['/api/events', id],
    enabled: !!id,
  });
}

export function useEventRsvps(eventId: string) {
  return useQuery<EventRsvp[]>({
    queryKey: ['/api/events', eventId, 'rsvps'],
    enabled: !!eventId,
  });
}

export function useCreateEventRsvp() {
  return useMutation({
    mutationFn: async (data: InsertEventRsvp) => {
      const response = await apiRequest('POST', `/api/events/${data.eventId}/rsvp`, {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
      });
      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      queryClient.invalidateQueries({ queryKey: ['/api/events', variables.eventId, 'rsvps'] });
    },
  });
}
