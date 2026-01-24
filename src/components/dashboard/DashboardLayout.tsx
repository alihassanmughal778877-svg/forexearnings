import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { useProfile } from "@/hooks/useProfile";
import { useWallet } from "@/hooks/useWallet";
import { useReferrer } from "@/hooks/useReferrer";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Wallet,
  Users,
  ArrowDownToLine,
  ArrowUpFromLine,
  History,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
  User,
  CircleDollarSign,
  TrendingUp,
  ChevronRight,
  Crown,
  ChartBar,
  Gift,
  Clock,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import logoBg from "../../../public/logo-bg.png";

const userNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/plans", icon: Crown, label: "Plans" },
  { href: "/dashboard/wallet", icon: Wallet, label: "Wallet" },
  // { href: "/dashboard/stats", icon: ChartBar, label: "My Stats" },
  { href: "/dashboard/team", icon: Users, label: "My Team" },
  // { href: "/dashboard/commission", icon: Gift, label: "Commission" },
  { href: "/dashboard/deposit", icon: ArrowDownToLine, label: "Deposit" },
  { href: "/dashboard/withdraw", icon: ArrowUpFromLine, label: "Withdraw" },
  { href: "/dashboard/transactions", icon: History, label: "Transactions" },
  { href: "/dashboard/history", icon: Clock, label: "Request History" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
];

const adminNavItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/deposits", icon: ArrowDownToLine, label: "Deposits" },
  { href: "/admin/withdrawals", icon: ArrowUpFromLine, label: "Withdrawals" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  isAdmin?: boolean;
}

export function DashboardLayout({
  children,
  isAdmin = false,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, isAdmin: userIsAdmin, user } = useAuth();
  const { data: profile } = useProfile();
  const { data: wallet } = useWallet();
  const { data: referrer } = useReferrer();

  const navItems = isAdmin ? adminNavItems : userNavItems;

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#b7e0ff]">
      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-[70px] bg-gradient-to-r from-[#003eb3] via-[#008cff] to-[#003eb3] z-50 flex items-center justify-between px-4 shadow-lg border-b border-blue-400/30">
        {/* Menu Button - Image jaisa soft rounded aur border wala */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="bg-white/10 backdrop-blur-md border border-white/30 p-2.5 rounded-xl text-white hover:bg-white/20 transition-all active:scale-95 shadow-inner"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo Section - Image ki tarah center align */}
        <div className="flex items-center justify-center h-auto max-w-[160px]">
          {/* Agar aap logo image use kar rahe hain */}
          {logoBg ? (
            <img
              src={logoBg}
              alt="Forex Earning"
              className="h-10 object-contain drop-shadow-md"
            />
          ) : (
            /* Agar logo image nahi hai to yeh text image jaisa dikhega */
            <div className="flex items-center gap-2">
              <TrendingUp className="text-white w-6 h-6" />
              <span className="text-white font-bold text-lg tracking-tight">
                Forex Earning
              </span>
            </div>
          )}
        </div>

        {/* Logout Button - Red gradient look jaisa image mein hai */}
        <button
          onClick={handleSignOut}
          className="bg-gradient-to-br from-red-400 to-red-600 border border-red-400/50 p-2.5 rounded-xl text-white hover:brightness-110 transition-all active:scale-95 shadow-md"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={cn(
          // CHANGE: bg-blue-white-center ko hata kar exact gradient color lagaya hai
          "fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-[#003eb3] via-[#008cff] to-[#003eb3] transform transition-transform duration-300 lg:translate-x-0 shadow-2xl border-r border-white/10",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full text-white">
          {/* Logo & Close Section */}
          <div className="h-22 flex items-center justify-between px-4 border-b border-white/10 bg-black/10">
            <Link to="/" className="flex items-center gap-3 group w-32 py-2">
              <img src={logoBg} alt="logo" className="drop-shadow-md" />
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Section - Background thora dark kiya taake highlight ho */}
          <div className="p-4 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/30 overflow-hidden flex items-center justify-center shadow-md">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate text-lg text-white">
                  {profile?.full_name || user?.email?.split("@")[0] || "User"}
                </p>
                <p className="text-[14px] text-blue-100/70 truncate">
                  {referrer?.full_name || referrer?.email || "Direct Account"}
                </p>
              </div>
            </div>

            {/* Balance Display with Glass Effect */}
            <div className="mt-4 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-inner">
              <p className="text-[13px] text-blue-100 font-medium">
                Current Balance
              </p>
              <p className="text-xl font-black text-white">
                Rs {Number(wallet?.balance || 0).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Navigation - Items ko modern spacing di hai */}
          <nav className="flex-1 py-4 px-3 space-y-2 overflow-y-auto custom-scrollbar pb-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-semibold transition-all duration-300",
                    isActive
                      ? "bg-white text-[#0066cc] shadow-xl scale-[1.02]"
                      : "text-white/90 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5",
                      isActive ? "text-[#0066cc]" : "text-white",
                    )}
                  />
                  {item.label}
                  {isActive && <ChevronRight className="ml-auto w-4 h-4" />}
                </Link>
              );
            })}

                        {/* Admin link for admins */}
            {!isAdmin && userIsAdmin && (
              <>
                <div className="my-4 border-t border-primary-foreground/10" />
                <Link
                  to="/admin"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-md font-medium text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground transition-all"
                >
                  <Shield className="w-6 h-6" />
                  Admin Panel
                </Link>
              </>
            )}

            {/* Back to dashboard for admin */}
            {isAdmin && (
              <>
                <div className="my-4 border-t border-primary-foreground/10" />
                <Link
                  to="/dashboard"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-lg font-medium text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground transition-all"
                >
                  <LayoutDashboard className="w-6 h-6" />
                  User Dashboard
                </Link>
              </>
            )}

            {/* Logout button inside nav */}
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-semibold text-red-100 hover:bg-red-500/20 transition-all"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>

          </nav>

          {/* Footer Section
    <div className="p-4 border-t border-white/10 bg-black/10">
      <Button
        variant="ghost"
        className="w-full justify-start gap-3 text-white hover:bg-white/10 rounded-2xl h-12"
        onClick={handleSignOut}
      >
        <LogOut className="w-6 h-6" />
        <span className="font-bold">Sign Out</span>
      </Button>
    </div> */}
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="lg:ml-72 min-h-screen pt-20 lg:pt-0 pb-20 lg:pb-0">
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-[#003eb3] via-[#008cff] to-[#003eb3] backdrop-blur-md border-t border-white/20 p-2 flex justify-around items-center lg:hidden z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
        {/* Home Icon */}
        <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2">
          <div
            className={cn(
              "w-6 h-6 transition-all",
              location.pathname === "/dashboard"
                ? "text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                : "text-white/70 hover:text-white",
            )}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          </div>
        </Link>

        {/* Wallet Icon */}
        <Link
          to="/dashboard/wallet"
          className="flex flex-col items-center gap-1 p-2"
        >
          <Wallet
            className={cn(
              "w-6 h-6 transition-all",
              location.pathname === "/dashboard/wallet"
                ? "text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                : "text-white/70 hover:text-white",
            )}
          />
        </Link>

        {/* Center Deposit Button (Special Design) */}
        <Link
          to="/dashboard/deposit"
          className="flex flex-col items-center gap-1 -mt-8"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#3fc1ff] to-[#0b72e7] flex items-center justify-center shadow-2xl border-4 border-[#003eb3] active:scale-90 transition-transform">
            <CircleDollarSign className="w-7 h-7 text-white" />
          </div>
        </Link>

        {/* Transactions Icon */}
        <Link
          to="/dashboard/transactions"
          className="flex flex-col items-center gap-1 p-2"
        >
          <TrendingUp
            className={cn(
              "w-6 h-6 transition-all",
              location.pathname === "/dashboard/transactions"
                ? "text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                : "text-white/70 hover:text-white",
            )}
          />
        </Link>

        {/* Profile Icon */}
        <Link
          to="/dashboard/profile"
          className="flex flex-col items-center gap-1 p-2"
        >
          <User
            className={cn(
              "w-6 h-6 transition-all",
              location.pathname === "/dashboard/profile"
                ? "text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                : "text-white/70 hover:text-white",
            )}
          />
        </Link>
      </div>
    </div>
  );
}
