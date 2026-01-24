import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Settings, Loader2, Save } from "lucide-react";

export default function AdminSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    referral_percentage: '10',
    withdrawal_fee_percentage: '5',
    min_withdrawal: '500',
    admin_easypaisa: '03001234567',
    admin_jazzcash: '03001234567',
  });

  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('*');
      
      if (error) throw error;
      
      const settingsMap: Record<string, string> = {};
      data?.forEach(item => {
        settingsMap[item.key] = item.value;
      });
      
      return settingsMap;
    },
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        referral_percentage: settings.referral_percentage || '10',
        withdrawal_fee_percentage: settings.withdrawal_fee_percentage || '5',
        min_withdrawal: settings.min_withdrawal || '500',
        admin_easypaisa: settings.admin_easypaisa || '03001234567',
        admin_jazzcash: settings.admin_jazzcash || '03001234567',
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updates = Object.entries(formData).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString(),
      }));

      for (const update of updates) {
        const { error } = await supabase
          .from('settings')
          .update({ value: update.value, updated_at: update.updated_at })
          .eq('key', update.key);

        if (error) throw error;
      }

      toast({
        title: "Settings saved!",
        description: "Your settings have been updated successfully.",
      });

      queryClient.invalidateQueries({ queryKey: ['settings'] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save settings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout isAdmin>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout isAdmin>
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="font-display text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">Configure platform settings</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Referral Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Referral Settings
              </CardTitle>
              <CardDescription>
                Configure referral bonus percentage
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="referral_percentage">Referral Percentage (%)</Label>
                <Input
                  id="referral_percentage"
                  type="number"
                  value={formData.referral_percentage}
                  onChange={(e) => setFormData({ ...formData, referral_percentage: e.target.value })}
                  className="mt-2"
                  min="0"
                  max="100"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Percentage of team member deposits given as referral earnings
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Withdrawal Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Withdrawal Settings</CardTitle>
              <CardDescription>
                Configure withdrawal fees and limits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="withdrawal_fee_percentage">Withdrawal Fee (%)</Label>
                <Input
                  id="withdrawal_fee_percentage"
                  type="number"
                  value={formData.withdrawal_fee_percentage}
                  onChange={(e) => setFormData({ ...formData, withdrawal_fee_percentage: e.target.value })}
                  className="mt-2"
                  min="0"
                  max="100"
                />
              </div>

              <div>
                <Label htmlFor="min_withdrawal">Minimum Withdrawal (PKR)</Label>
                <Input
                  id="min_withdrawal"
                  type="number"
                  value={formData.min_withdrawal}
                  onChange={(e) => setFormData({ ...formData, min_withdrawal: e.target.value })}
                  className="mt-2"
                  min="0"
                />
              </div>
            </CardContent>
          </Card>

          {/* Payment Account Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Payment Accounts</CardTitle>
              <CardDescription>
                Your account numbers for receiving deposits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="admin_easypaisa">Easypaisa Number</Label>
                <Input
                  id="admin_easypaisa"
                  type="text"
                  value={formData.admin_easypaisa}
                  onChange={(e) => setFormData({ ...formData, admin_easypaisa: e.target.value })}
                  className="mt-2"
                  placeholder="03001234567"
                />
              </div>

              <div>
                <Label htmlFor="admin_jazzcash">JazzCash Number</Label>
                <Input
                  id="admin_jazzcash"
                  type="text"
                  value={formData.admin_jazzcash}
                  onChange={(e) => setFormData({ ...formData, admin_jazzcash: e.target.value })}
                  className="mt-2"
                  placeholder="03001234567"
                />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" variant="hero" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Settings
              </>
            )}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
