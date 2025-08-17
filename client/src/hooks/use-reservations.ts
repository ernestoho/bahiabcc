import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertReservation } from "@shared/schema";

export function useCreateReservation() {
  return useMutation({
    mutationFn: async (data: InsertReservation) => {
      const response = await apiRequest('POST', '/api/reservations', data);
      return response.json();
    },
  });
}
