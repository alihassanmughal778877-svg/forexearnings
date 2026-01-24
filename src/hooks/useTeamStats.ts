import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

interface TeamStats {
  totalTeam: number;
  totalTeamInvestment: number;
  totalBonus: number;
}

export function useTeamStats() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['team-stats', user?.id],
    queryFn: async (): Promise<TeamStats> => {
      if (!user) return { totalTeam: 0, totalTeamInvestment: 0, totalBonus: 0 };
      
      // Get direct team members (level 1)
      const { data: directTeam, error: directError } = await supabase
        .from('profiles')
        .select('id')
        .eq('referred_by', user.id);
      
      if (directError) throw directError;
      
      // Get level 2 team members
      const { data: level2Team, error: level2Error } = await supabase
        .from('profiles')
        .select('id')
        .eq('level2_referrer', user.id);
      
      if (level2Error) throw level2Error;
      
      // Get level 3 team members
      const { data: level3Team, error: level3Error } = await supabase
        .from('profiles')
        .select('id')
        .eq('level3_referrer', user.id);
      
      if (level3Error) throw level3Error;
      
      const totalTeam = (directTeam?.length || 0) + (level2Team?.length || 0) + (level3Team?.length || 0);
      
      // Get all team member IDs
      const allTeamIds = [
        ...(directTeam?.map(t => t.id) || []),
        ...(level2Team?.map(t => t.id) || []),
        ...(level3Team?.map(t => t.id) || [])
      ];
      
      // Get team investments (deposits)
      let totalTeamInvestment = 0;
      if (allTeamIds.length > 0) {
        const { data: teamDeposits, error: depositsError } = await supabase
          .from('deposits')
          .select('amount')
          .in('user_id', allTeamIds)
          .eq('status', 'approved');
        
        if (!depositsError && teamDeposits) {
          totalTeamInvestment = teamDeposits.reduce((sum, d) => sum + Number(d.amount), 0);
        }
      }
      
      // Get user's total bonus from referral earnings
      const { data: bonusTransactions, error: bonusError } = await supabase
        .from('transactions')
        .select('amount')
        .eq('user_id', user.id)
        .eq('type', 'referral_earning');
      
      if (bonusError) throw bonusError;
      
      const totalBonus = bonusTransactions?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;
      
      return {
        totalTeam,
        totalTeamInvestment,
        totalBonus
      };
    },
    enabled: !!user,
  });
}