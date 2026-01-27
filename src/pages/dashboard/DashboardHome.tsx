// @ts-nocheck
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useProfile } from "@/hooks/useProfile";
import { useReferrer } from "@/hooks/useReferrer";
import { useWallet } from "@/hooks/useWallet";
import { usePlans } from "@/hooks/usePlans";
import { Button } from "@/components/ui/button";
import {
  Copy,
  Check,
  Wallet,
  Package,
  Users,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  User,
  Banknote,
  TrendingUp,
  Gift,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import ArrowDownLeftDeopit from "../../../public/deposit.png";
import ArrowDownLeftTransations from "../../../public/transaction.png";
import ArrowDownLeftMyPlans from "../../../public/work-plan.png";
import ArrowDownLeftTeam from "../../../public/partners.png";
import ArrowDownLeftwithdraw from "../../../public/atm.png";
import support from "../../../public/customer-service.png";
import app from "../../../public/smartphone.png";
import verify from "../../../public/paper.png";
import { useTeamStats } from "@/hooks/useTeamStats";

// Quick action items matching the screenshot layout
const quickActions = [
  {
    icon: Wallet,
    label: "Withdraw",
    href: "/dashboard/withdraw",
    bgColor: "bg-blue-100",
  },
  {
    icon: Package,
    label: "My Plans",
    href: "/dashboard/plans",
    bgColor: "bg-amber-100",
  },
  {
    icon: Users,
    label: "My Team",
    href: "/dashboard/team",
    bgColor: "bg-cyan-100",
  },
  {
    icon: ArrowDownLeft,
    label: "Deposit",
    href: "/dashboard/deposit",
    bgColor: "bg-green-100",
  },
  {
    icon: History,
    label: "Transactions",
    href: "/dashboard/transactions",
    bgColor: "bg-orange-100",
  },
];

function ActionItem({ action }: any) {
  return (
    <Link to={action.href} className="flex flex-col items-center gap-1">
      <div
        className={`w-16 h-16 rounded-full ${action.bgColor} flex items-center justify-center shadow-md`}
      >
        <img src={action.icon} className="w-10 h-10 text-foreground" />
      </div>
      <span className="text-[14px] text-dark font-medium">{action.label}</span>
    </Link>
  );
}

export default function DashboardHome() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: referrer } = useReferrer();
  const { data: wallet, isLoading: walletLoading } = useWallet();
  // const { data: plans, isLoading: plansLoading } = usePlans();
  const { data: teamStats, isLoading: teamStatsLoading } = useTeamStats();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  // Generate referral link with username
  const referralLink = profile?.username
    ? `${window.location.origin}/auth?ref=${profile.username.replace(
        /\s+/g,
        "",
      )}`
    : "";

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Referral link copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick action items matching the screenshot layout
  const quickActions = [
    {
      icon: ArrowDownLeftDeopit,
      label: "Deposit",
      href: "/dashboard/deposit",
      bgColor: "bg-green-100",
    },
    {
      icon: ArrowDownLeftTransations,
      label: "Transactions",
      href: "/dashboard/transactions",
      bgColor: "bg-orange-100",
    },
    {
      icon: ArrowDownLeftwithdraw,
      label: "Withdraw",
      href: "/dashboard/withdraw",
      bgColor: "bg-blue-100",
    },
    {
      icon: ArrowDownLeftTeam,
      label: "My Team",
      href: "/dashboard/team",
      bgColor: "bg-cyan-100",
    },
    {
      icon: ArrowDownLeftMyPlans,
      label: "My Plans",
      href: "/dashboard/plans",
      bgColor: "bg-amber-100",
    },
  ];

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
      <div className="space-y-4 animate-fade-in max-w-lg mx-auto lg:max-w-none">
        {/* Header with gradient background */}
        <div className="relative h-[290px] rounded-2xl pt-4 pb-8 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 rounded-full blur-2xl" />

          {/* Quick Actions Grid - Circular icons like screenshot */}
          {/* <div className="relative z-10 flex flex-wrap justify-center gap-4 mb-4">
            {quickActions.map((action, index) => (
              <Link 
                key={index} 
                to={action.href}
                className="flex flex-col items-center gap-1 group"
              >
                <div className={`w-14 h-14 rounded-full ${action.bgColor} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                  <action.icon className="w-6 h-6 text-foreground" />
                </div>
                <span className="text-[10px] text-primary-foreground font-medium">{action.label}</span>
              </Link>
            ))}
          </div> */}

          <div className="absolute bottom-10 left-1/2 ms-[-25px] -translate-x-28">
            <ActionItem action={quickActions[0]} />
          </div>

          <div className="absolute bottom-10 left-1/2 ms-[12px] translate-x-16">
            <ActionItem action={quickActions[1]} />
          </div>

          <div className="absolute bottom-[140px] left-1/2 ms-[60px] -translate-x-44">
            <ActionItem action={quickActions[2]} />
          </div>

          <div className="absolute bottom-[140px] left-1/2 ms-[-70px] left-1/2 translate-x-32">
            <ActionItem action={quickActions[3]} />
          </div>

          <div className="absolute bottom-[190px] left-1/2 ms-[-155px] left-1/2 translate-x-32">
            <ActionItem action={quickActions[4]} />
          </div>

          {/* Profile Avatar in center */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
            <Link to="/dashboard/profile">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-foreground to-muted border-4 border-primary-foreground/50 flex items-center justify-center shadow-xl overflow-hidden">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-primary" />
                )}
              </div>
            </Link>
          </div>
        </div>

        {/* User Info Card */}
        <div className="relative z-10 bg-card rounded-xl p-3 border border-[#008cff] shadow-lg">
          {profileLoading || walletLoading ? (
            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-6 w-28" />
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <div>
                <p className="text-md font-semibold text-foreground">
                  ID: {profile?.full_name || "User"}
                </p>
                <p className="text-[15px] text-muted-foreground">
                  Ref-by: {referrer?.full_name || referrer?.email || "Direct"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[15px] text-muted-foreground">
                  Current balance
                </p>
                <p className="text-lg font-bold text-primary">
                  {wallet?.balance?.toLocaleString() || "0"}{" "}
                  <span className="text-md">Rs</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Refer Link Section */}
        <div className="bg-gradient-to-b from-[#008cff] to-[#005bb5] rounded-xl p-1.5 border border-[#0070cc] shadow-md max-w-full">
          {/* Header Text: Margin bilkul kam kar diya taake box chota lage */}
          <p className="text-center text-white/90 font-medium text-[10px] mb-1">
            Refer Link
          </p>

          {/* Link Container: Bahut compact padding p-1 use ki hai */}
          <div className="flex items-center gap-1 bg-white rounded-md p-1 shadow-inner">
            {profileLoading ? (
              <Skeleton className="h-3 flex-1 bg-gray-200" />
            ) : (
              <p className="flex-1 text-[11px] text-gray-700 truncate px-1">
                {referralLink}
              </p>
            )}

            {/* Copy Button: Isko vertical divider ke sath image jaisa banaya hai */}
            <div className="border-l border-gray-200 pl-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={copyReferralLink}
                className="shrink-0 h-6 w-6 hover:bg-gray-100 rounded-sm"
              >
                {copied ? (
                  <Check className="w-3 h-3 text-green-500" />
                ) : (
                  <Copy className="w-3 h-3 text-gray-500" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="grid grid-cols-4 gap-3 mt-5 text-center">
          {[
            { img: support, label: "Support", href: "/dashboard" },
            { img: ArrowDownLeftTeam, label: "Team" , href: "/dashboard/team" },
            { img: app, label: "App", href: "https://whatsapp.com/channel/0029Vb7Hn3K1iUxf4zmKgs1h" },
            { img: verify, label: "Telegram" , href: "/dashboard" },
          ].map((b, i) => (
            <div key={i}>
              <Link to={b.href}>
              <div className="bg-gradient-to-b from-[#3fc1ff] to-[#0b72e7] rounded-[22px] p-3 flex justify-center items-center shadow-lg border border-[#0b63c5]">
                <img src={b.img} className="w-10 h-10 object-contain" />
              </div>
              <p className="text-xs mt-1 font-semibold">{b.label}</p>
              </Link>
            </div>
          ))}
        </div>

        {/* Investment Plans Section */}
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
                    {stat.isCount
                      ? stat.value
                      : `Rs ${Number(stat.value).toLocaleString()}`}
                  </p>
                )}
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                  {stat.label}
                </p>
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
