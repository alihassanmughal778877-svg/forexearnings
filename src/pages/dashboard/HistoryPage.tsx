import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useHistory } from "@/hooks/useHistory";
import { Clock, ArrowDownLeft, ArrowUpRight, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HistoryPage() {
  const { data: history, isLoading } = useHistory();
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const filteredHistory = history?.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <Badge className="bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
    }
  };

  const pendingCount = history?.filter(h => h.status === 'pending').length || 0;
  const approvedCount = history?.filter(h => h.status === 'approved').length || 0;
  const rejectedCount = history?.filter(h => h.status === 'rejected').length || 0;

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Clock className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">Request History</p>
              <p className="text-primary-foreground/80 text-lg">All deposit & withdrawal requests</p>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center mx-auto mb-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <p className="text-xs text-muted-foreground">Pending</p>
            <p className="font-bold text-yellow-600 dark:text-yellow-400">{pendingCount}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xs text-muted-foreground">Approved</p>
            <p className="font-bold text-green-600 dark:text-green-400">{approvedCount}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-2">
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-xs text-muted-foreground">Rejected</p>
            <p className="font-bold text-red-600 dark:text-red-400">{rejectedCount}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <Tabs defaultValue="all" className="w-full" onValueChange={(v) => setFilter(v as typeof filter)}>
          <TabsList className="grid w-full grid-cols-4 h-auto p-1 bg-muted/50">
            <TabsTrigger value="all" className="text-xs py-2">All</TabsTrigger>
            <TabsTrigger value="pending" className="text-xs py-2">Pending</TabsTrigger>
            <TabsTrigger value="approved" className="text-xs py-2">Approved</TabsTrigger>
            <TabsTrigger value="rejected" className="text-xs py-2">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* History List */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              {filter === 'all' ? 'All Requests' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Requests`}
            </h3>
            <Badge variant="secondary">{filteredHistory?.length || 0} total</Badge>
          </div>
          
          <div className="p-4">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-xl" />
                ))}
              </div>
            ) : filteredHistory && filteredHistory.length > 0 ? (
              <div className="space-y-3">
                {filteredHistory.map((item) => (
                  <div 
                    key={`${item.type}-${item.id}`} 
                    className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          item.type === 'deposit' ? 'bg-primary/10' : 'bg-destructive/10'
                        }`}>
                          {item.type === 'deposit' ? (
                            <ArrowDownLeft className={`w-5 h-5 ${item.type === 'deposit' ? 'text-primary' : 'text-destructive'}`} />
                          ) : (
                            <ArrowUpRight className="w-5 h-5 text-destructive" />
                          )}
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-foreground capitalize">{item.type}</p>
                          <p className="text-xs text-muted-foreground">{item.payment_method}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          item.type === 'deposit' ? 'text-primary' : 'text-destructive'
                        }`}>
                          {item.type === 'deposit' ? '+' : '-'}Rs {Number(item.amount).toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(item.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      {getStatusBadge(item.status)}
                      {item.admin_notes && (
                        <p className="text-xs text-muted-foreground italic truncate max-w-[150px]">
                          Note: {item.admin_notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-7 h-7 text-muted-foreground" />
                </div>
                <p className="text-lg text-muted-foreground">No requests found</p>
                <p className="text-xs text-muted-foreground mt-1">Your request history will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}