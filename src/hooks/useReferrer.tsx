import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

interface ReferrerInfo {
  full_name: string | null;
  email: string;
}

export function useReferrer() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['referrer', user?.id],
    queryFn: async (): Promise<ReferrerInfo | null> => {
      if (!user) return null;
      
      // First get the user's profile to get referred_by
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('referred_by')
        .eq('id', user.id)
        .maybeSingle();
      
      if (profileError || !profile?.referred_by) return null;
      
      // Then get the referrer's profile
      const { data: referrer, error: referrerError } = await supabase
        .from('profiles')
        .select('full_name, email')
        .eq('id', profile.referred_by)
        .maybeSingle();
      
      if (referrerError) throw referrerError;
      return referrer;
    },
    enabled: !!user,
  });
}