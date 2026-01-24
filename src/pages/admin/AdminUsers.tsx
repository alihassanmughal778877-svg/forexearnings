import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminUsers() {
  const { data: users, isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => {
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (profilesError) throw profilesError;

      // Get wallets for all users
      const { data: wallets, error: walletsError } = await supabase
        .from('wallets')
        .select('*');

      if (walletsError) throw walletsError;

      // Get team counts
      const usersWithData = profiles?.map(profile => {
        const wallet = wallets?.find(w => w.user_id === profile.id);
        const teamCount = profiles?.filter(p => p.referred_by === profile.id).length || 0;
        
        return {
          ...profile,
          wallet,
          teamCount,
        };
      });

      return usersWithData;
    },
  });

  return (
    <DashboardLayout isAdmin>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Manage Users</h1>
          <p className="text-muted-foreground mt-1">View all registered users</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              All Users ({users?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : users && users.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Referral Code</TableHead>
                      <TableHead>Team</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Earnings</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          {user.full_name || 'N/A'}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono">
                            {user.referral_code}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.teamCount}</TableCell>
                        <TableCell className="font-semibold">
                          ₨{Number(user.wallet?.balance || 0).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-primary font-semibold">
                          ₨{Number(user.wallet?.total_earnings || 0).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-lg text-muted-foreground">
                          {new Date(user.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No users found</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
