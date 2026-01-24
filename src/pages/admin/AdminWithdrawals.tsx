import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Check, X, Loader2, Copy } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminWithdrawals() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [processing, setProcessing] = useState<string | null>(null);

  const { data: withdrawals, isLoading } = useQuery({
    queryKey: ['admin-withdrawals'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('withdrawals')
        .select(`
          *,
          profiles:user_id (
            email,
            full_name
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const handleAction = async (withdrawalId: string, action: 'approved' | 'rejected') => {
    setProcessing(withdrawalId);
    
    try {
      const { error } = await supabase
        .from('withdrawals')
        .update({ status: action, updated_at: new Date().toISOString() })
        .eq('id', withdrawalId);

      if (error) throw error;

      toast({
        title: action === 'approved' ? 'Withdrawal Approved' : 'Withdrawal Rejected',
        description: `The withdrawal has been ${action} successfully.`,
      });

      queryClient.invalidateQueries({ queryKey: ['admin-withdrawals'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setProcessing(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Account number copied to clipboard",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-warning/20 text-warning border-warning">Pending</Badge>;
      case 'approved':
        return <Badge variant="outline" className="bg-success/20 text-success border-success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <DashboardLayout isAdmin>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Manage Withdrawals</h1>
          <p className="text-muted-foreground mt-1">Process withdrawal requests</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-display">All Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : withdrawals && withdrawals.length > 0 ? (
              <div className="space-y-4">
                {withdrawals.map((withdrawal) => (
                  <div 
                    key={withdrawal.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-border gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-semibold">
                          {(withdrawal.profiles as any)?.full_name || 'N/A'}
                        </p>
                        {getStatusBadge(withdrawal.status)}
                      </div>
                      <p className="text-lg text-muted-foreground">
                        {(withdrawal.profiles as any)?.email}
                      </p>
                      <div className="flex flex-wrap gap-4 mt-2 text-lg">
                        <span>Amount: <strong>₨{Number(withdrawal.amount).toLocaleString()}</strong></span>
                        <span>Fee: <strong className="text-destructive">₨{Number(withdrawal.fee_amount).toLocaleString()}</strong></span>
                        <span>Net: <strong className="text-primary">₨{Number(withdrawal.net_amount).toLocaleString()}</strong></span>
                      </div>
                      <div className="flex flex-wrap gap-4 mt-2 text-lg">
                        <span>Method: <strong className="capitalize">{withdrawal.payment_method}</strong></span>
                        <span>Account: <strong>{withdrawal.account_name}</strong></span>
                        <div className="flex items-center gap-1">
                          <span className="font-mono">{withdrawal.account_number}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={() => copyToClipboard(withdrawal.account_number)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(withdrawal.created_at).toLocaleString()}
                      </p>
                    </div>
                    
                    {withdrawal.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="hero" 
                          size="sm"
                          onClick={() => handleAction(withdrawal.id, 'approved')}
                          disabled={processing === withdrawal.id}
                        >
                          {processing === withdrawal.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Check className="w-4 h-4 mr-1" />
                          )}
                          Approve
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleAction(withdrawal.id, 'rejected')}
                          disabled={processing === withdrawal.id}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No withdrawals found</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
