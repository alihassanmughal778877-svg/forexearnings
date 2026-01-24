import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export interface HistoryItem {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  payment_method: string;
  admin_notes?: string | null;
}

export function useHistory() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['history', user?.id],
    queryFn: async (): Promise<HistoryItem[]> => {
      if (!user) return [];
      
      const [depositsRes, withdrawalsRes] = await Promise.all([
        supabase
          .from('deposits')
          .select('id, amount, status, created_at, payment_method, admin_notes')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false }),
        supabase
          .from('withdrawals')
          .select('id, amount, status, created_at, payment_method, admin_notes')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false }),
      ]);

      const deposits: HistoryItem[] = (depositsRes.data || []).map(d => ({
        ...d,
        type: 'deposit' as const,
      }));

      const withdrawals: HistoryItem[] = (withdrawalsRes.data || []).map(w => ({
        ...w,
        type: 'withdrawal' as const,
      }));

      // Combine and sort by date
      return [...deposits, ...withdrawals].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    },
    enabled: !!user,
  });
}