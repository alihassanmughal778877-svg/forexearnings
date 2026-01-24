import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useSettings } from "@/hooks/useSettings";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Copy, Check, Loader2, ArrowDownLeft, Smartphone } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export default function DepositPage() {
  const { data: settings } = useSettings();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'jazzcash'>('easypaisa');
  const [transactionId, setTransactionId] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const accountNumbers = {
    easypaisa: settings?.admin_easypaisa || '03001234567',
    jazzcash: settings?.admin_jazzcash || '03001234567',
  };

  const copyNumber = (type: string, number: string) => {
    navigator.clipboard.writeText(number);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !screenshot || !amount) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields and upload payment screenshot",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const fileExt = screenshot.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('payment-screenshots')
        .upload(fileName, screenshot);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('payment-screenshots')
        .getPublicUrl(fileName);

      const { error: depositError } = await supabase
        .from('deposits')
        .insert({
          user_id: user.id,
          amount: parseFloat(amount),
          payment_method: paymentMethod,
          transaction_id: transactionId || null,
          screenshot_url: publicUrl,
        });

      if (depositError) throw depositError;

      toast({
        title: "Deposit submitted!",
        description: "Your deposit request has been submitted for approval.",
      });

      setAmount("");
      setTransactionId("");
      setScreenshot(null);
      
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit deposit",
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
  {/* Background Decorative Blurs */}
  <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-3xl" />
  <div className="absolute bottom-[-20%] left-[-10%] w-24 h-24 bg-blue-400/20 rounded-full blur-3xl" />
  
  <div className="relative z-10 flex items-center gap-4">
    {/* Icon Container: Glassmorphism style */}
    <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
      <ArrowDownLeft className="w-7 h-7 text-white" />
    </div>
    
    <div>
      {/* Title: Bold and Clear */}
      <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
        Deposit
      </h1>
      {/* Subtext: Light blue-white tone */}
      <p className="text-blue-100/80 text-sm md:text-base font-medium">
        Add funds to your wallet
      </p>
    </div>
  </div>
</div>

        {/* Payment Methods */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 p-4 border-b border-border bg-muted/30">
            <Smartphone className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Payment Details</h3>
          </div>
          <div className="p-4 space-y-3">
            <p className="text-lg text-muted-foreground">Send payment to one of these accounts</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div 
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'easypaisa' 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setPaymentMethod('easypaisa')}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-emerald-600">Easypaisa</span>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'easypaisa' ? 'border-primary bg-primary' : 'border-muted-foreground'
                  }`}>
                    {paymentMethod === 'easypaisa' && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-lg">{accountNumbers.easypaisa}</span>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyNumber('easypaisa', accountNumbers.easypaisa);
                    }}
                  >
                    {copied === 'easypaisa' ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div 
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'jazzcash' 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setPaymentMethod('jazzcash')}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-red-600">JazzCash</span>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'jazzcash' ? 'border-primary bg-primary' : 'border-muted-foreground'
                  }`}>
                    {paymentMethod === 'jazzcash' && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-lg">{accountNumbers.jazzcash}</span>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyNumber('jazzcash', accountNumbers.jazzcash);
                    }}
                  >
                    {copied === 'jazzcash' ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deposit Form */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-foreground">Submit Deposit</h3>
            <p className="text-lg text-muted-foreground">After sending payment, fill in the details below</p>
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="amount">Amount (PKR)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="mt-2"
                  min="100"
                  required
                />
              </div>

              <div>
                <Label htmlFor="transactionId">Transaction ID (optional)</Label>
                <Input
                  id="transactionId"
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="Enter transaction ID if available"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="screenshot">Payment Screenshot *</Label>
                <div className="mt-2">
                  <label 
                    htmlFor="screenshot"
                    className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                      screenshot ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {screenshot ? (
                      <div className="text-center">
                        <Check className="w-8 h-8 text-primary mx-auto mb-2" />
                        <p className="text-lg font-medium">{screenshot.name}</p>
                        <p className="text-xs text-muted-foreground">Click to change</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-lg text-muted-foreground">Click to upload screenshot</p>
                      </div>
                    )}
                    <input
                      id="screenshot"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit Deposit Request'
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