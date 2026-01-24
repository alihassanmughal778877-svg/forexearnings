import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Plan {
  id: string;
  name: string;
  amount: number;
  daily_return_percentage: number;
  duration_days: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export function usePlans() {
  return useQuery({
    queryKey: ['plans'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('plans')
        .select('*')
        .eq('is_active', true)
        .order('amount', { ascending: true });
      
      if (error) throw error;
      return data as Plan[];
    },
  });
}