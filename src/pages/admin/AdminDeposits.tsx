import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Check, X, Eye, Loader2 } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AdminDeposits() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [processing, setProcessing] = useState<string | null>(null);
  const [viewImage, setViewImage] = useState<string | null>(null);

  const { data: deposits, isLoading } = useQuery({
    queryKey: ['admin-deposits'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('deposits')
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

  const handleAction = async (depositId: string, action: 'approved' | 'rejected') => {
    setProcessing(depositId);
    
    try {
      const { error } = await supabase
        .from('deposits')
        .update({ status: action, updated_at: new Date().toISOString() })
        .eq('id', depositId);

      if (error) throw error;

      toast({
        title: action === 'approved' ? 'Deposit Approved' : 'Deposit Rejected',
        description: `The deposit has been ${action} successfully.`,
      });

      queryClient.invalidateQueries({ queryKey: ['admin-deposits'] });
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
          <h1 className="font-display text-3xl font-bold">Manage Deposits</h1>
          <p className="text-muted-foreground mt-1">Review and approve deposit requests</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-display">All Deposits</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : deposits && deposits.length > 0 ? (
              <div className="space-y-4">
                {deposits.map((deposit) => (
                  <div 
                    key={deposit.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-border gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-semibold">
                          {(deposit.profiles as any)?.full_name || 'N/A'}
                        </p>
                        {getStatusBadge(deposit.status)}
                      </div>
                      <p className="text-lg text-muted-foreground">
                        {(deposit.profiles as any)?.email}
                      </p>
                      <div className="flex flex-wrap gap-4 mt-2 text-lg">
                        <span>Amount: <strong className="text-primary">₨{Number(deposit.amount).toLocaleString()}</strong></span>
                        <span>Method: <strong className="capitalize">{deposit.payment_method}</strong></span>
                        {deposit.transaction_id && (
                          <span>TxID: <strong className="font-mono">{deposit.transaction_id}</strong></span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(deposit.created_at).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setViewImage(deposit.screenshot_url)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      
                      {deposit.status === 'pending' && (
                        <>
                          <Button 
                            variant="hero" 
                            size="sm"
                            onClick={() => handleAction(deposit.id, 'approved')}
                            disabled={processing === deposit.id}
                          >
                            {processing === deposit.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Check className="w-4 h-4 mr-1" />
                            )}
                            Approve
                          </Button>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => handleAction(deposit.id, 'rejected')}
                            disabled={processing === deposit.id}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No deposits found</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Image Preview Dialog */}
      <Dialog open={!!viewImage} onOpenChange={() => setViewImage(null)}>
        <DialogContent className="max-w-2xl max-h-xl">
          <DialogHeader>
            <DialogTitle>Payment Screenshot</DialogTitle>
          </DialogHeader>
          {viewImage && (
            <img 
              src={viewImage} 
              alt="Payment screenshot" 
              className="w-full rounded-lg h-auto object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
