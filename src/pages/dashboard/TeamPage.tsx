// import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
// import { useTeam } from "@/hooks/useTeam";
// import { useProfile } from "@/hooks/useProfile";
// import { Button } from "@/components/ui/button";
// import { Users, Copy, Check, UserPlus, Link as LinkIcon } from "lucide-react";
// import { useState } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { Skeleton } from "@/components/ui/skeleton";

// export default function TeamPage() {
//   const { data: team, isLoading } = useTeam();
//   const { data: profile } = useProfile();
//   const [copied, setCopied] = useState(false);
//   const { toast } = useToast();

//   const referralLink = profile?.full_name
//     ? `${window.location.origin}/auth?ref=${profile.full_name.replace(
//         /\s+/g,
//         ""
//       )}`
//     : "";

//   const copyReferralLink = () => {
//     navigator.clipboard.writeText(referralLink);
//     setCopied(true);
//     toast({
//       title: "Copied!",
//       description: "Referral link copied to clipboard",
//     });
//     setTimeout(() => setCopied(false), 2000);
//   };

//   return (
//     <DashboardLayout>
//       <div className="space-y-4 md:space-y-6 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
//         {/* Header Section */}
//         <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
//           <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
//           <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />

//           <div className="relative z-10 flex items-center gap-4">
//             <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
//               <Users className="w-8 h-8 text-primary-foreground" />
//             </div>
//             <div>
//               <p className="text-primary-foreground/80 text-lg">Team Members</p>
//               {isLoading ? (
//                 <Skeleton className="h-10 w-16 bg-primary-foreground/20" />
//               ) : (
//                 <p className="text-3xl md:text-4xl font-bold text-primary-foreground font-display">
//                   {team?.length || 0}
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Refer Link Section */}
//         <div className="bg-primary/10 rounded-xl p-4 border border-primary/20">
//           <p className="text-center text-primary font-semibold text-lg mb-2 flex items-center justify-center gap-2">
//             <LinkIcon className="w-4 h-4" />
//             Your Referral Link
//           </p>
//           <div className="flex items-center gap-2 bg-card rounded-lg border border-border p-3">
//             <p className="flex-1 text-md md:text-lg text-muted-foreground truncate font-mono">
//               {referralLink}
//             </p>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={copyReferralLink}
//               className="shrink-0 hover:bg-primary/10"
//             >
//               {copied ? (
//                 <Check className="w-5 h-5 text-primary" />
//               ) : (
//                 <Copy className="w-5 h-5 text-primary" />
//               )}
//             </Button>
//           </div>
//         </div>

//         {/* Team Stats */}
//         <div className=" gap-3">
//           <div className="relative bg-card rounded-xl p-4 border-2 border-dashed border-primary/30 shadow-sm">
//             <div className="absolute -top-2 left-3">
//               <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
//                 ☕ #1
//               </span>
//             </div>
//             <div className="flex justify-center mt-4 mb-3">
//               <div className="w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center bg-primary/10">
//                 <Users className="w-8 h-8 text-primary" />
//               </div>
//             </div>
//             <div className="text-center">
//               {isLoading ? (
//                 <Skeleton className="h-7 w-16 mx-auto mb-1" />
//               ) : (
//                 <p className="text-xl font-bold text-primary">
//                   {team?.length || 0}
//                 </p>
//               )}
//               <p className="text-xs text-muted-foreground">Total Referrals</p>
//             </div>
//           </div>

//           {/* <div className="relative bg-card rounded-xl p-4 border-2 border-dashed border-primary/30 shadow-sm">
//             <div className="absolute -top-2 left-3">
//               <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
//                 🍋 #2
//               </span>
//             </div>
//             <div className="flex justify-center mt-4 mb-3">
//               <div className="w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center bg-primary/10">
//                 <UserPlus className="w-8 h-8 text-primary" />
//               </div>
//             </div>
//             <div className="text-center">
//               <p className="text-xl font-bold text-primary">5%</p>
//               <p className="text-xs text-muted-foreground">Commission Rate</p>
//             </div>
//           </div> */}
//         </div>

//         {/* Team Members List */}
//         <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
//           <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
//             <h3 className="font-semibold text-foreground flex items-center gap-2">
//               <Users className="w-5 h-5 text-primary" />
//               Team Members
//             </h3>
//           </div>

//           <div className="p-4">
//             {isLoading ? (
//               <div className="space-y-3">
//                 {[1, 2, 3].map((i) => (
//                   <Skeleton key={i} className="h-16 w-full rounded-xl" />
//                 ))}
//               </div>
//             ) : team && team.length > 0 ? (
//               <div className="space-y-3">
//                 {team.map((member, index) => (
//                   <div
//                     key={member.id}
//                     className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
//                         {(
//                           member.full_name?.[0] || member.email[0]
//                         ).toUpperCase()}
//                       </div>
//                       <div>
//                         <p className="text-lg font-semibold text-foreground">
//                           {member.full_name || "User"}
//                         </p>
//                         <p className="text-xs text-muted-foreground">
//                           {member.email}
//                         </p>
//                       </div>
//                     </div>
//                     <p className="text-xs text-muted-foreground">
//                       {new Date(member.created_at).toLocaleDateString()}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-8">
//                 <div className="w-14 h-14 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
//                   <UserPlus className="w-7 h-7 text-muted-foreground" />
//                 </div>
//                 <p className="text-lg text-muted-foreground">
//                   No team members yet
//                 </p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Share your referral link to build your team
//                 </p>
//                 <Button onClick={copyReferralLink} className="mt-4" size="sm">
//                   <Copy className="w-4 h-4 mr-2" />
//                   Copy Referral Link
//                 </Button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Bottom padding for mobile nav */}
//         <div className="h-4 lg:hidden" />
//       </div>
//     </DashboardLayout>
//   );
// }


// @ts-nocheck
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useTeamLevels } from "@/hooks/useTeamLevels";
import { useProfile } from "@/hooks/useProfile";
import { Button } from "@/components/ui/button";
import {
  Users,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  DollarSign,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeamPage() {
  const { data: levels, isLoading } = useTeamLevels();
  console.log(levels, "levelsssss")
  const { data: profile } = useProfile();
  const [copied, setCopied] = useState(false);
  const [expandedLevels, setExpandedLevels] = useState<number[]>([0]);
  const { toast } = useToast();

  // Use full_name for referral link
  const referralLink = profile?.username
    ? `${window.location.origin}/auth?ref=${profile.username.replace(/\s+/g, "")}`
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

  const toggleLevel = (level: number) => {
    setExpandedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level],
    );
  };

  // Commission percentages - only Level 1 (7%) and Level 2 (3%) get commission
  const getCommissionLabel = (level: number) => {
    if (level === 1) return "7% Commission";
    if (level === 2) return "3% Commission";
    return null; // No commission for levels 3-10
  };

  const totalTeam = levels?.reduce((sum, l) => sum + l.members.length, 0) || 0;

  return (
    <DashboardLayout>
      <div className="space-y-4 animate-fade-in max-w-2xl mx-auto lg:max-w-none">
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          {/* Header Stats */}
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-primary-foreground/80 text-lg">Team Members</p>
              {isLoading ? (
                <Skeleton className="h-10 w-16 bg-primary-foreground/20" />
              ) : (
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground font-display">
                  {totalTeam}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Referral Link Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-3 overflow-hidden shadow-xl border border-white/10">
          <p className="text-center text-white font-bold text-sm mb-2 tracking-wider">
            REFERRAL LINK
          </p>
          <div className="flex items-center gap-2 bg-white/50 rounded-xl py-0 px-2 border border-slate-500/30">
            <p className="flex-1 text-sm text-slate-200 truncate font-mono">
              {referralLink || "Set username to get referral link"}
            </p>
            <Button
              variant="ghost"
              size="icon"
              onClick={copyReferralLink}
              disabled={!referralLink}
              className="shrink-0 text-white hover:bg-white/10"
            >
              {copied ? (
                <Check className="w-5 h-5" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Team Levels Grid - 10 Levels */}
        <div className="grid grid-cols-2 gap-3">
          {isLoading ? (
            <>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <Skeleton key={i} className="h-32 rounded-2xl" />
              ))}
            </>
          ) : (
            levels?.map((levelData) => {
              const commissionLabel = getCommissionLabel(levelData.level);

              return (
                <div
                  key={levelData.level}
                  className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-3 overflow-hidden shadow-xl border border-white/10"
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleLevel(levelData.level)}
                  >
                    <div>
                      <h3 className="text-white font-bold text-lg">
                        Level {levelData.level}
                      </h3>
                      <p className="text-white text-sm">
                        {levelData.members.length} Members
                      </p>
                      {commissionLabel && (
                        <div className="flex items-center gap-1 mt-1">
                          {/* <DollarSign className="w-3 h-3 text-green-400" /> */}
                          <span className="text-green-400 text-xs font-semibold">
                            {commissionLabel}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="w-7 h-7 rounded-full bg-white/50 flex items-center justify-center text-white">
                      {expandedLevels.includes(levelData.level) ? (
                        <ChevronUp className="w-7 h-7" />
                      ) : (
                        <ChevronDown className="w-7 h-7" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Members List */}
                  {expandedLevels.includes(levelData.level) &&
                    levelData.members.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {levelData.members.map((member) => (
                          <div
                            key={member.id}
                            className="bg-white/10 rounded-xl p-3 border border-slate-500/30"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-sm">
                                  {(member.username || "U")[0].toUpperCase()}
                                </span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-sm truncate">
                                  {member.username || "User"}
                                </p>
                                <p className="text-white text-xs truncate">
                                  {member.phone || ""}
                                </p>
                                <p className="text-white text-xs font-semibold">
                                  Invest: {member.totalInvestment.toLocaleString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {expandedLevels.includes(levelData.level) &&
                    levelData.members.length === 0 && (
                      <div className="mt-3 text-center py-4">
                        <p className="text-white text-sm">No members yet</p>
                      </div>
                    )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}
