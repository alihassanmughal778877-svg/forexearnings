import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useCommissions } from "@/hooks/useCommissions";
import { useWallet } from "@/hooks/useWallet";
import { Gift, TrendingUp, Calendar, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function CommissionPage() {
  const { data: commissions, isLoading } = useCommissions();
  const { data: wallet } = useWallet();

  const totalCommission = commissions?.reduce((sum, c) => sum + Number(c.amount), 0) || 0;

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Gift className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">Commissions</p>
              <p className="text-primary-foreground/80 text-lg">Your referral earnings</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-xs text-muted-foreground">Total Earned</span>
            </div>
            <p className="text-2xl font-bold text-primary">
              Rs {totalCommission.toLocaleString()}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-accent-foreground" />
              <span className="text-xs text-muted-foreground">Wallet Earnings</span>
            </div>
            <p className="text-2xl font-bold text-accent-foreground">
              Rs {Number(wallet?.total_earnings || 0).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Commission Rates Info */}
        <div className="bg-muted/50 rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Gift className="w-5 h-5 text-primary" />
            Commission Rates
          </h3>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-card rounded-lg p-3 border border-border">
              <p className="text-lg font-bold text-primary">7%</p>
              <p className="text-xs text-muted-foreground">Level 1</p>
            </div>
            <div className="bg-card rounded-lg p-3 border border-border">
              <p className="text-lg font-bold text-primary">3%</p>
              <p className="text-xs text-muted-foreground">Level 2</p>
            </div>
          </div>
        </div>

        {/* Commissions List */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Commission History
            </h3>
            <Badge variant="secondary">{commissions?.length || 0} total</Badge>
          </div>
          
          <div className="p-4">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-xl" />
                ))}
              </div>
            ) : commissions && commissions.length > 0 ? (
              <div className="space-y-3">
                {commissions.map((commission) => (
                  <div 
                    key={commission.id} 
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                        <Gift className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-foreground">
                          {commission.description || 'Referral Bonus'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(commission.created_at).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-primary">
                      +Rs {Number(commission.amount).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-7 h-7 text-muted-foreground" />
                </div>
                <p className="text-lg text-muted-foreground">No commissions yet</p>
                <p className="text-xs text-muted-foreground mt-1">Invite friends to earn referral bonuses</p>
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