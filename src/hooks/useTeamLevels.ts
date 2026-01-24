import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

interface TeamMember {
  id: string;
  full_name: string | null;
  phone: string | null;
  email: string;
  totalInvestment: number;
}

interface LevelData {
  level: number;
  members: TeamMember[];
}

export function useTeamLevels() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['team-levels', user?.id],
    queryFn: async (): Promise<LevelData[]> => {
      if (!user) return [];
      
      const levels: LevelData[] = [];
      
      // Level 1: Direct referrals
      const { data: level1, error: error1 } = await supabase
        .from('profiles')
        .select('id, full_name, phone, email')
        .eq('referred_by', user.id);
      
      if (error1) throw error1;
      
      // Get investments for level 1 members
      const level1Members = await getInvestmentsForMembers(level1 || []);
      levels.push({ level: 1, members: level1Members });
      
      // Level 2
      const { data: level2, error: error2 } = await supabase
        .from('profiles')
        .select('id, full_name, phone, email')
        .eq('level2_referrer', user.id);
      
      if (error2) throw error2;
      const level2Members = await getInvestmentsForMembers(level2 || []);
      levels.push({ level: 2, members: level2Members });
      
      // Level 3
      const { data: level3, error: error3 } = await supabase
        .from('profiles')
        .select('id, full_name, phone, email')
        .eq('level3_referrer', user.id);
      
      if (error3) throw error3;
      const level3Members = await getInvestmentsForMembers(level3 || []);
      levels.push({ level: 3, members: level3Members });
      
      // Levels 4-10: These might not have specific columns yet, so we'll show empty for now
      for (let i = 4; i <= 10; i++) {
        levels.push({ level: i, members: [] });
      }
      
      return levels;
    },
    enabled: !!user,
  });
}

async function getInvestmentsForMembers(members: any[]): Promise<TeamMember[]> {
  if (members.length === 0) return [];
  
  const memberIds = members.map(m => m.id);
  
  const { data: deposits } = await supabase
    .from('deposits')
    .select('user_id, amount')
    .in('user_id', memberIds)
    .eq('status', 'approved');
  
  // Calculate total investment per user
  const investmentMap: Record<string, number> = {};
  deposits?.forEach(d => {
    investmentMap[d.user_id] = (investmentMap[d.user_id] || 0) + Number(d.amount);
  });
  
  return members.map(m => ({
    id: m.id,
    full_name: m.full_name,
    phone: m.phone,
    email: m.email,
    totalInvestment: investmentMap[m.id] || 0,
  }));
}