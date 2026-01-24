import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ArrowDownToLine, ArrowUpFromLine, Wallet, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const [usersRes, depositsRes, withdrawalsRes, pendingDepositsRes, pendingWithdrawalsRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('deposits').select('amount').eq('status', 'approved'),
        supabase.from('withdrawals').select('amount').eq('status', 'approved'),
        supabase.from('deposits').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('withdrawals').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      ]);
      console.log(usersRes, "usersRes")

      const totalDeposits = depositsRes.data?.reduce((sum, d) => sum + Number(d.amount), 0) || 0;
      const totalWithdrawals = withdrawalsRes.data?.reduce((sum, w) => sum + Number(w.amount), 0) || 0;

      return {
        totalUsers: usersRes.count || 0,
        totalDeposits,
        totalWithdrawals,
        pendingDeposits: pendingDepositsRes.count || 0,
        pendingWithdrawals: pendingWithdrawalsRes.count || 0,
      };
    },
  });

  return (
    <DashboardLayout isAdmin>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-white-foreground mt-1">Overview of platform statistics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-2">
          <Card className="bg-gradient-to-b from-[#008cff] to-[#005bb5]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium text-white">Total Users</CardTitle>
              <Users className="w-5 h-5 text-white" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-3xl font-bold font-display text-white">{stats?.totalUsers}</p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-b from-[#008cff] to-[#005bb5]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium text-white">Total Deposits</CardTitle>
              <ArrowDownToLine className="w-5 h-5 text-white" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <p className="text-3xl font-bold font-display text-white">
                  ₨{stats?.totalDeposits.toLocaleString()}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-b from-[#008cff] to-[#005bb5]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium text-white">Total Withdrawals</CardTitle>
              <ArrowUpFromLine className="w-5 h-5 text-white" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <p className="text-3xl font-bold font-display text-white">
                  ₨{stats?.totalWithdrawals.toLocaleString()}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-b from-[#008cff] to-[#005bb5]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium text-white">Net Balance</CardTitle>
              <Wallet className="w-5 h-5 text-white" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <p className="text-3xl font-bold font-display text-white">
                  ₨{((stats?.totalDeposits || 0) - (stats?.totalWithdrawals || 0)).toLocaleString()}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Pending Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className={stats?.pendingDeposits ? 'border-warning' : ''}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning" />
                <CardTitle className="font-display">Pending Deposits</CardTitle>
              </div>
              {!isLoading && stats?.pendingDeposits ? (
                <span className="px-3 py-1 rounded-full bg-warning/20 text-warning font-semibold text-lg">
                  {stats.pendingDeposits} pending
                </span>
              ) : null}
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Review and approve pending deposit requests
              </p>
              <Button asChild variant="outline">
                <Link to="/admin/deposits">View Deposits</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className={stats?.pendingWithdrawals ? 'border-warning' : ''}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning" />
                <CardTitle className="font-display">Pending Withdrawals</CardTitle>
              </div>
              {!isLoading && stats?.pendingWithdrawals ? (
                <span className="px-3 py-1 rounded-full bg-warning/20 text-warning font-semibold text-lg">
                  {stats.pendingWithdrawals} pending
                </span>
              ) : null}
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Process pending withdrawal requests
              </p>
              <Button asChild variant="outline">
                <Link to="/admin/withdrawals">View Withdrawals</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
