import { Link2, Upload, Wallet, Shield, Users, Banknote } from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "Unique Referral Link",
    description: "Get your personal referral link and share it with friends and family to grow your network.",
  },
  {
    icon: Upload,
    title: "Easy Deposits",
    description: "Deposit via Easypaisa or JazzCash. Just upload your payment screenshot for quick verification.",
  },
  {
    icon: Wallet,
    title: "Instant Wallet",
    description: "Track your balance, earnings, and withdrawals in real-time from your personal dashboard.",
  },
  {
    icon: Users,
    title: "Team Building",
    description: "Build your team and earn a percentage every time your team members make deposits.",
  },
  {
    icon: Banknote,
    title: "Quick Withdrawals",
    description: "Request withdrawals anytime. Get paid directly to your Easypaisa or JazzCash account.",
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    description: "Your data and transactions are protected with enterprise-grade security measures.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Start earning in three simple steps: Sign up, share your link, and earn from your team's activity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
