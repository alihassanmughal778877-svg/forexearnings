import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useWallet } from "@/hooks/useWallet";
import { useTeam } from "@/hooks/useTeam";
import { useTeamStats } from "@/hooks/useTeamStats";
import { 
  Wallet, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft,
  Banknote,
  CircleDollarSign,
  Gift,
  ChartBar
} from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function StatsPage() {
  const { data: wallet, isLoading: walletLoading } = useWallet();
  const { data: team } = useTeam();
  const { data: teamStats, isLoading: teamStatsLoading } = useTeamStats();

  const statsCards = [
    {
      number: 1,
      icon: Banknote,
      value: wallet?.balance || 0,
      label: "Total Investment",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    {
      number: 2,
      icon: ArrowUpRight,
      value: wallet?.total_withdrawn || 0,
      label: "Total Withdraw",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    {
      number: 3,
      icon: CircleDollarSign,
      value: wallet?.total_earnings || 0,
      label: "Total Earnings",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    {
      number: 4,
      icon: Users,
      value: team?.length || 0,
      label: "Direct Team",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
      isCount: true
    },
    {
      number: 5,
      icon: Users,
      value: teamStats?.totalTeam || 0,
      label: "Total Team",
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
      borderColor: "border-accent/30",
      isCount: true
    },
    {
      number: 6,
      icon: Banknote,
      value: teamStats?.totalTeamInvestment || 0,
      label: "Team Investment",
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
      borderColor: "border-accent/30"
    },
    {
      number: 7,
      icon: Gift,
      value: teamStats?.totalBonus || 0,
      label: "Total Bonus",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    {
      number: 8,
      icon: TrendingUp,
      value: (wallet?.total_earnings || 0) + (teamStats?.totalBonus || 0),
      label: "Total Income",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <ChartBar className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">
                My Statistics
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                Complete overview of your earnings and team
              </p>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="relative z-10 flex gap-3 mt-4">
            <Button asChild variant="glass" className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-0">
              <Link to="/dashboard/deposit">
                <ArrowDownLeft className="w-4 h-4 mr-2" />
                Deposit
              </Link>
            </Button>
            <Button asChild variant="glass" className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-0">
              <Link to="/dashboard/withdraw">
                <ArrowUpRight className="w-4 h-4 mr-2" />
                Withdraw
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {statsCards.map((stat, index) => (
            <div 
              key={index}
              className={`relative bg-card rounded-xl p-4 border-2 border-dashed ${stat.borderColor} shadow-sm hover:shadow-md transition-all`}
            >
              {/* Badge Number */}
              <div className="absolute -top-2 left-3 flex items-center gap-1">
                <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="text-[10px]">☕</span> #{stat.number}
                </span>
                <span className="text-accent text-lg">🍋</span>
              </div>

              {/* Icon Circle */}
              <div className="flex justify-center mt-4 mb-3">
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-dashed ${stat.borderColor} flex items-center justify-center ${stat.bgColor}`}>
                  <stat.icon className={`w-8 h-8 md:w-10 md:h-10 ${stat.color}`} />
                </div>
              </div>

              {/* Value */}
              <div className="text-center">
                {(walletLoading || teamStatsLoading) && !stat.isCount ? (
                  <Skeleton className="h-7 w-24 mx-auto mb-1" />
                ) : (
                  <p className={`text-lg md:text-xl font-bold ${stat.color}`}>
                    {stat.isCount ? stat.value : `Rs ${Number(stat.value).toLocaleString()}`}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}