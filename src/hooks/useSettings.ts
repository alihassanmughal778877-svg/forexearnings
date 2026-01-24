import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useSettings() {
  return useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('*');
      
      if (error) throw error;
      
      const settings: Record<string, string> = {};
      data?.forEach(item => {
        settings[item.key] = item.value;
      });
      
      return settings;
    },
  });
}
