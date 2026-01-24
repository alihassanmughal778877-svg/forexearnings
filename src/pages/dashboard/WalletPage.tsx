import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useWallet } from "@/hooks/useWallet";
import { useTeam } from "@/hooks/useTeam";
import { useTeamStats } from "@/hooks/useTeamStats";
import { Button } from "@/components/ui/button";
import { 
  Wallet, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Banknote, 
  CircleDollarSign,
  Users,
  Gift
} from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export default function WalletPage() {
  const { data: wallet, isLoading } = useWallet();
  const { data: team } = useTeam();
  const { data: teamStats, isLoading: teamStatsLoading } = useTeamStats();

  const statsCards = [
    {
      number: 1,
      icon: Banknote,
      value: wallet?.balance || 0,
      label: "Total Investment",
    },
    {
      number: 2,
      icon: TrendingUp,
      value: wallet?.total_earnings || 0,
      label: "Total Earnings",
    },
    {
      number: 3,
      icon: ArrowUpRight,
      value: wallet?.total_withdrawn || 0,
      label: "Total Withdrawn",
    },
    {
      number: 4,
      icon: Users,
      value: teamStats?.totalTeam || 0,
      label: "Total Team",
      isCount: true,
    },
    {
      number: 5,
      icon: Banknote,
      value: teamStats?.totalTeamInvestment || 0,
      label: "Team Investment",
    },
    {
      number: 6,
      icon: Gift,
      value: teamStats?.totalBonus || 0,
      label: "Total Bonus",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10 max-w-md mx-auto">
  {/* Decorative Circles - Inko thora light rakha hai 3D effect ke liye */}
  <div className="absolute top-[-10%] right-[-5%] w-24 h-24 bg-white/10 rounded-full blur-2xl" />
  <div className="absolute bottom-[-10%] left-[-5%] w-20 h-20 bg-blue-400/20 rounded-full blur-2xl" />
  
  <div className="relative z-10 flex items-center gap-4">
    {/* Wallet Icon Box - Compact size w-14 h-14 */}
    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner">
      <Wallet className="w-7 h-7 text-white" />
    </div>
    <div>
      <p className="text-blue-100/90 text-sm font-medium">Available Balance</p>
      {isLoading ? (
        <Skeleton className="h-8 w-32 bg-white/20 mt-1" />
      ) : (
        <p className="text-2xl md:text-3xl font-black text-white tracking-tight">
          Rs {Number(wallet?.balance || 0).toLocaleString()}
        </p>
      )}
    </div>
  </div>
  
  {/* Quick Actions - Buttons ko thora chota aur clean kiya hai */}
  <div className="relative z-10 flex gap-3 mt-5">
    <Button asChild className="flex-1 h-10 bg-white/15 hover:bg-white/25 text-white border border-white/10 rounded-xl backdrop-blur-sm transition-all active:scale-95">
      <Link to="/dashboard/deposit">
        <ArrowDownLeft className="w-4 h-4 mr-1.5" />
        <span className="text-xs font-bold uppercase tracking-wider">Deposit</span>
      </Link>
    </Button>
    <Button asChild className="flex-1 h-10 bg-white/15 hover:bg-white/25 text-white border border-white/10 rounded-xl backdrop-blur-sm transition-all active:scale-95">
      <Link to="/dashboard/withdraw">
        <ArrowUpRight className="w-4 h-4 mr-1.5" />
        <span className="text-xs font-bold uppercase tracking-wider">Withdraw</span>
      </Link>
    </Button>
  </div>
</div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 pt-4 max-w-sm mx-auto">
  {statsCards.map((stat, index) => (
    <div 
      key={index}
      // CHANGE 1: Border Radius zyada kiya (rounded-[30px]) image jaisa bananay ke liye.
      // Border color wahi light blue (#adcfff) rakha hai.
      className="relative bg-white rounded-[30px] p-3 border-2 border-[#adcfff] shadow-sm flex flex-col items-center min-h-[200px]"
    >
      {/* Top Header Section */}
      <div className="w-full flex justify-between items-center px-1 mb-1">
        {/* CHANGE 2: Badge ka color light kiya (Light blue bg, dark blue text) */}
        <div className="bg-[#93c5fd] text-[#1e40af] text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <span>☕</span> #{stat.number}
        </div>
        <span className="text-lg">🍋</span>
      </div>

      {/* Horizontal Dashed Line */}
      <div className="w-full border-t border-dashed border-[#adcfff] my-2"></div>

      {/* Icon Circle Section */}
      <div className="flex justify-center my-3">
        {/* CHANGE 3: Icon ke circle ka border aur ander ka color thora light kiya */}
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#60a5fa] flex items-center justify-center p-1">
          <div className="w-full h-full rounded-full bg-[#eff6ff] flex items-center justify-center">
            {/* Icon color */}
            <stat.icon className="w-7 h-7 text-[#2563eb]" />
          </div>
        </div>
      </div>

      {/* Text Section */}
      <div className="text-center mt-auto pb-1">
        {teamStatsLoading ? (
          <Skeleton className="h-7 w-24 mx-auto" />
        ) : (
          <p className="text-xl font-bold text-[#1e3a8a] tracking-tight">
            {stat.isCount ? stat.value : `Rs ${Number(stat.value).toLocaleString()}`}
          </p>
        )}
        <p className="text-[11px] text-gray-500 font-medium mt-0.5">
          {stat.label}
        </p>
      </div>
    </div>
  ))}
</div>

        {/* Quick Actions Grid */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CircleDollarSign className="w-5 h-5 text-primary" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Link 
              to="/dashboard/deposit"
              className="flex items-center gap-3 p-4 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                <ArrowDownLeft className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Deposit</p>
                <p className="text-xs text-muted-foreground">Add funds</p>
              </div>
            </Link>
            <Link 
              to="/dashboard/withdraw"
              className="flex items-center gap-3 p-4 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                <ArrowUpRight className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Withdraw</p>
                <p className="text-xs text-muted-foreground">Cash out</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}