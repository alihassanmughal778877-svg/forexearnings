// import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
// import { usePlans } from "@/hooks/usePlans";
// import { Package, TrendingUp, Clock, Percent, Users } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Button } from "@/components/ui/button";
// import { Link } from "react-router-dom";

// export default function PlansPage() {
//   const { data: plans, isLoading } = usePlans();

//   // Plan details with direct/indirect commissions
//   const planDetails = [
//     { amount: 1000, daily: "30-35", direct: 70, indirect: 10 },
//     { amount: 2500, daily: "75-80", direct: 175, indirect: 75 },
//     { amount: 5000, daily: "150-160", direct: 350, indirect: 150 },
//     { amount: 8000, daily: "240-250", direct: 560, indirect: 240 },
//     { amount: 10000, daily: "300-320", direct: 700, indirect: 300 },
//     { amount: 12000, daily: "360-400", direct: 840, indirect: 360 },
//     { amount: 18500, daily: "580-600", direct: 1295, indirect: 555 },
//     { amount: 36000, daily: "1,100-1,200", direct: 2520, indirect: 1080 },
//     { amount: 50000, daily: "1,500-1,600", direct: 3500, indirect: 1500 },
//     { amount: 72000, daily: "2,200-2,400", direct: 5040, indirect: 2160 },
//     { amount: 96000, daily: "3,000-3,200", direct: 6720, indirect: 2880 },
//     { amount: 120000, daily: "3,600-4,000", direct: 8400, indirect: 3600 },
//   ];

//   return (
//     <DashboardLayout>
//       <div className="space-y-4 animate-fade-in max-w-lg mx-auto lg:max-w-none">
        
//         {/* Header Section */}
//         <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-2xl p-4 overflow-hidden border border-white/10 shadow-lg">
//           <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          
//           <div className="relative z-10 flex items-center gap-3">
//             <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
//               <Package className="w-6 h-6 text-primary-foreground" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-primary-foreground font-display">
//                 Investment Plans
//               </h1>
//               <p className="text-primary-foreground/80 text-xs">
//                 Choose a plan to start earning
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Plans Grid */}
//         {isLoading ? (
//           <div className="grid grid-cols-1 gap-3">
//             {[...Array(6)].map((_, i) => (
//               <Skeleton key={i} className="h-32 rounded-xl" />
//             ))}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 gap-3">
//             {plans?.map((plan, index) => {
//               const details = planDetails[index] || planDetails[0];
              
//               return (
//                 <div 
//                   key={plan.id}
//                   className="bg-card rounded-xl border border-border overflow-hidden shadow-sm"
//                 >
//                   {/* Plan Header */}
//                   <div className="bg-gradient-to-r from-[#003eb3] via-[#008cff] to-[#003eb3] p-3 flex items-center justify-between shadow-md border-b border-white/10">
//                     <div className="flex items-center gap-2">
//                       <span className="bg-primary-foreground/20 text-primary-foreground text-xs font-bold px-2 py-1 rounded">
//                         Package {index + 1}
//                       </span>
//                     </div>
//                     <span className="text-primary-foreground font-bold text-lg">
//                       Rs {plan.amount.toLocaleString()}
//                     </span>
//                   </div>
                  
//                   {/* Plan Details */}
//                   <div className="p-3 space-y-2">
//                     <div className="grid grid-cols-2 gap-2 text-center">
//                       <div className="bg-muted/50 rounded-lg p-2">
//                         <div className="flex items-center justify-center gap-1 text-primary mb-1">
//                           <TrendingUp className="w-3 h-3" />
//                         </div>
//                         <p className="text-[10px] text-muted-foreground">Daily</p>
//                         <p className="text-xs font-semibold text-foreground">Rs {details.daily}</p>
//                       </div>
//                       <div className="bg-muted/50 rounded-lg p-2">
//                         <div className="flex items-center justify-center gap-1 text-primary mb-1">
//                           <Users className="w-3 h-3" />
//                         </div>
//                         <p className="text-[10px] text-muted-foreground">Direct</p>
//                         <p className="text-xs font-semibold text-foreground">Rs {details.direct}</p>
//                       </div>
//                       {/* <div className="bg-muted/50 rounded-lg p-2">
//                         <div className="flex items-center justify-center gap-1 text-primary mb-1">
//                           <Users className="w-3 h-3" />
//                         </div>
//                         <p className="text-[10px] text-muted-foreground">Indirect</p>
//                         <p className="text-xs font-semibold text-foreground">Rs {details.indirect}</p>
//                       </div> */}
//                     </div>
                    
//                     <Button asChild className="w-full h-9 text-xs" variant="hero">
//                       <Link to={`/dashboard/deposit?plan=${plan.id}&amount=${plan.amount}`}>
//                         Buy Package
//                       </Link>
//                     </Button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* Bottom padding for mobile nav */}
//         <div className="h-4 lg:hidden" />
//       </div>
//     </DashboardLayout>
//   );
// }



import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { usePlans } from "@/hooks/usePlans";
import { useWallet } from "@/hooks/useWallet";
import { Package, TrendingUp, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function PlansPage() {
  const { data: plans, isLoading } = usePlans();
  const { data: wallet } = useWallet();
  const { toast } = useToast();
  const navigate = useNavigate();

  const userBalance = wallet?.balance || 0;

  // Plan details with direct/indirect commissions
  const planDetails = [
    { amount: 1000, daily: "30-35", direct: 70, indirect: 10 },
    { amount: 2500, daily: "75-80", direct: 175, indirect: 75 },
    { amount: 5000, daily: "150-160", direct: 350, indirect: 150 },
    { amount: 8000, daily: "240-250", direct: 560, indirect: 240 },
    { amount: 10000, daily: "300-320", direct: 700, indirect: 300 },
    { amount: 12000, daily: "360-400", direct: 840, indirect: 360 },
    { amount: 18500, daily: "580-600", direct: 1295, indirect: 555 },
    { amount: 36000, daily: "1,100-1,200", direct: 2520, indirect: 1080 },
    { amount: 50000, daily: "1,500-1,600", direct: 3500, indirect: 1500 },
    { amount: 72000, daily: "2,200-2,400", direct: 5040, indirect: 2160 },
    { amount: 96000, daily: "3,000-3,200", direct: 6720, indirect: 2880 },
    { amount: 120000, daily: "3,600-4,000", direct: 8400, indirect: 3600 },
  ];

  const handleInvestClick = (planAmount: number, planId: string) => {
    if (userBalance < planAmount) {
      toast({
        title: "Insufficient Balance",
        description: `You need Rs ${planAmount.toLocaleString()} to invest in this package. Your current balance is Rs ${userBalance.toLocaleString()}. Please deposit funds first.`,
        variant: "destructive",
      });
      return;
    }
    // User has enough balance, navigate to deposit page
    navigate(`/dashboard/deposit?plan=${planId}&amount=${planAmount}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 animate-fade-in max-w-lg mx-auto lg:max-w-none">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-2xl p-4 overflow-hidden border border-white/10 shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-foreground font-display">
                Investment Plans
              </h1>
              <p className="text-primary-foreground/80 text-xs">
                Choose a plan to start earning
              </p>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {plans?.map((plan, index) => {
              const details = planDetails[index] || planDetails[0];
              const canAfford = userBalance >= plan.amount;
              
              return (
                <div 
                  key={plan.id}
                  className="bg-card rounded-xl border border-border overflow-hidden shadow-sm"
                >
                  {/* Plan Header */}
                  <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="bg-primary-foreground/20 text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                        Package {index + 1}
                      </span>
                      {/* {!canAfford && (
                        <span className="bg-red-500/80 text-white text-[10px] font-medium px-2 py-0.5 rounded">
                          Insufficient Balance
                        </span>
                      )} */}
                    </div>
                    <span className="text-primary-foreground font-bold text-lg">
                      Rs {plan.amount.toLocaleString()}
                    </span>
                  </div>
                  
                  {/* Plan Details */}
                  <div className="p-3 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="bg-muted/50 rounded-lg p-2">
                        <div className="flex items-center justify-center gap-1 text-primary mb-1">
                          <TrendingUp className="w-3 h-3" />
                        </div>
                        <p className="text-[10px] text-muted-foreground">Daily</p>
                        <p className="text-xs font-semibold text-foreground">Rs {details.daily}</p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-2">
                        <div className="flex items-center justify-center gap-1 text-primary mb-1">
                          <Users className="w-3 h-3" />
                        </div>
                        <p className="text-[10px] text-muted-foreground">Direct</p>
                        <p className="text-xs font-semibold text-foreground">Rs {details.direct}</p>
                      </div>
                      {/* <div className="bg-muted/50 rounded-lg p-2">
                        <div className="flex items-center justify-center gap-1 text-primary mb-1">
                          <Users className="w-3 h-3" />
                        </div>
                        <p className="text-[10px] text-muted-foreground">Indirect</p>
                        <p className="text-xs font-semibold text-foreground">Rs {details.indirect}</p>
                      </div> */}
                    </div>
                    
                    <Button 
                      className="w-full h-9 text-xs relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] text-white " 
                      variant={canAfford ? "hero" : "secondary"}
                      onClick={() => handleInvestClick(plan.amount, plan.id)}
                    >
                      {/* {canAfford ? 'Invest Now' : 'Deposit First'} */}
                      Buy Package
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}