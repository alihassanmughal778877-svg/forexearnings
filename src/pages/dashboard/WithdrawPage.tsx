import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useWallet } from "@/hooks/useWallet";
import { useSettings } from "@/hooks/useSettings";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, AlertCircle, Wallet, ArrowUpRight, Check } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export default function WithdrawPage() {
  const { data: wallet } = useWallet();
  const { data: settings } = useSettings();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'jazzcash'>('easypaisa');
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [loading, setLoading] = useState(false);

  const feePercentage = parseFloat(settings?.withdrawal_fee_percentage || '5');
  const minWithdrawal = parseFloat(settings?.min_withdrawal || '500');
  const balance = Number(wallet?.balance || 0);
  
  const amountNum = parseFloat(amount) || 0;
  const feeAmount = amountNum * (feePercentage / 100);
  const netAmount = amountNum - feeAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    if (amountNum < minWithdrawal) {
      toast({
        title: "Invalid amount",
        description: `Minimum withdrawal is Rs ${minWithdrawal.toLocaleString()}`,
        variant: "destructive",
      });
      return;
    }

    if (amountNum > balance) {
      toast({
        title: "Insufficient balance",
        description: "You don't have enough balance for this withdrawal",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const { error: withdrawalError } = await supabase
        .from('withdrawals')
        .insert({
          user_id: user.id,
          amount: amountNum,
          fee_amount: feeAmount,
          net_amount: netAmount,
          account_number: accountNumber,
          account_name: accountName,
          payment_method: paymentMethod,
        });

      if (withdrawalError) throw withdrawalError;

      const { error: walletError } = await supabase
        .from('wallets')
        .update({ balance: balance - amountNum })
        .eq('user_id', user.id);

      if (walletError) throw walletError;

      toast({
        title: "Withdrawal submitted!",
        description: "Your withdrawal request has been submitted for approval.",
      });

      setAmount("");
      setAccountNumber("");
      setAccountName("");
      
      queryClient.invalidateQueries({ queryKey: ['wallet'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit withdrawal",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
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
              <ArrowUpRight className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">Withdraw</p>
              <p className="text-primary-foreground/80 text-lg">Cash out your earnings</p>
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-lg text-muted-foreground">Available Balance</p>
              <p className="text-2xl font-bold text-primary font-display">
                Rs {balance.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="text-lg">
            <p className="font-medium text-foreground">Withdrawal Info</p>
            <p className="text-muted-foreground">
              Minimum: Rs {minWithdrawal.toLocaleString()} | Fee: {feePercentage}%
            </p>
          </div>
        </div>

        {/* Withdrawal Form */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-foreground">Withdrawal Details</h3>
            <p className="text-lg text-muted-foreground">Enter your account details to receive payment</p>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Payment Method */}
              <div>
                <Label>Payment Method</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div 
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                      paymentMethod === 'easypaisa' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setPaymentMethod('easypaisa')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-semibold text-emerald-600">Easypaisa</span>
                      {paymentMethod === 'easypaisa' && <Check className="w-4 h-4 text-primary" />}
                    </div>
                  </div>
                  <div 
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                      paymentMethod === 'jazzcash' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setPaymentMethod('jazzcash')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-semibold text-red-600">JazzCash</span>
                      {paymentMethod === 'jazzcash' && <Check className="w-4 h-4 text-primary" />}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="amount">Amount (PKR)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={`Min Rs ${minWithdrawal.toLocaleString()}`}
                  className="mt-2"
                  min={minWithdrawal}
                  max={balance}
                  required
                />
              </div>

              <div>
                <Label htmlFor="accountName">Account Holder Name</Label>
                <Input
                  id="accountName"
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Enter account holder name"
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Enter account/phone number"
                  className="mt-2"
                  required
                />
              </div>

              {/* Summary */}
              {amountNum > 0 && (
                <div className="p-4 rounded-xl bg-muted/50 space-y-2">
                  <div className="flex justify-between text-lg">
                    <span className="text-muted-foreground">Withdrawal Amount</span>
                    <span>Rs {amountNum.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-muted-foreground">Fee ({feePercentage}%)</span>
                    <span className="text-destructive">-Rs {feeAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-border">
                    <span>You'll Receive</span>
                    <span className="text-primary">Rs {netAmount.toLocaleString()}</span>
                  </div>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading || amountNum < minWithdrawal || amountNum > balance}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  'Submit Withdrawal Request'
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom padding for mobile nav */}
        <div className="h-4 lg:hidden" />
      </div>
    </DashboardLayout>
  );
}