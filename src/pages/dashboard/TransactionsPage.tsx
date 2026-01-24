import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useTransactions } from "@/hooks/useTransactions";
import { ArrowUpRight, ArrowDownLeft, History, Gift } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function TransactionsPage() {
  const { data: transactions, isLoading } = useTransactions();

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'bg-primary/10 text-primary';
      case 'referral_earning':
        return 'bg-accent/20 text-accent-foreground';
      case 'withdrawal':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'deposit':
        return 'Deposit';
      case 'referral_earning':
        return 'Referral Bonus';
      case 'withdrawal':
        return 'Withdrawal';
      default:
        return type;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <History className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">Transactions</p>
              <p className="text-primary-foreground/80 text-lg">View all your transactions</p>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <ArrowDownLeft className="w-5 h-5 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">Deposits</p>
            <p className="font-bold text-primary">
              {transactions?.filter(t => t.type === 'deposit').length || 0}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-2">
              <ArrowUpRight className="w-5 h-5 text-destructive" />
            </div>
            <p className="text-xs text-muted-foreground">Withdrawals</p>
            <p className="font-bold text-destructive">
              {transactions?.filter(t => t.type === 'withdrawal').length || 0}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-3 text-center">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
              <Gift className="w-5 h-5 text-accent-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">Referrals</p>
            <p className="font-bold text-accent-foreground">
              {transactions?.filter(t => t.type === 'referral_earning').length || 0}
            </p>
          </div>
        </div>

        {/* Transactions List */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              All Transactions
            </h3>
            <Badge variant="secondary">{transactions?.length || 0} total</Badge>
          </div>
          
          <div className="p-4">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-xl" />
                ))}
              </div>
            ) : transactions && transactions.length > 0 ? (
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div 
                    key={tx.id} 
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getTypeColor(tx.type)}`}>
                        {tx.type === 'withdrawal' ? (
                          <ArrowUpRight className="w-5 h-5" />
                        ) : tx.type === 'referral_earning' ? (
                          <Gift className="w-5 h-5" />
                        ) : (
                          <ArrowDownLeft className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-foreground">{getTypeLabel(tx.type)}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.description || new Date(tx.created_at).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <p className={`font-bold ${
                      tx.type === 'withdrawal' ? 'text-destructive' : 'text-primary'
                    }`}>
                      {tx.type === 'withdrawal' ? '-' : '+'}Rs {Math.abs(Number(tx.amount)).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <History className="w-7 h-7 text-muted-foreground" />
                </div>
                <p className="text-lg text-muted-foreground">No transactions yet</p>
                <p className="text-xs text-muted-foreground mt-1">Your transaction history will appear here</p>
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