import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export interface Commission {
  id: string;
  amount: number;
  description: string | null;
  created_at: string;
}

export function useCommissions() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['commissions', user?.id],
    queryFn: async (): Promise<Commission[]> => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('transactions')
        .select('id, amount, description, created_at')
        .eq('user_id', user.id)
        .eq('type', 'referral_earning')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });
}