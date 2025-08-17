import { useQuery } from "@tanstack/react-query";
import type { MenuItem } from "@shared/schema";

export function useMenu(category?: string) {
  return useQuery<MenuItem[]>({
    queryKey: ['/api/menu', category].filter(Boolean),
    enabled: true,
  });
}

export function useMenuItem(id: string) {
  return useQuery<MenuItem>({
    queryKey: ['/api/menu', id],
    enabled: !!id,
  });
}
