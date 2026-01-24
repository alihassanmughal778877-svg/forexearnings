import { ArrowRight, TrendingUp, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container relative z-10 px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-primary/20 mb-8 animate-slide-in">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-lg font-medium text-secondary-foreground">Start Earning Today</span>
          </div>
          
          {/* Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-in-delay-1">
            Earn Money with
            <span className="text-gradient block mt-2">Forex Referrals</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-in-delay-2">
            Join thousands of traders earning passive income through our forex referral program. 
            Invite friends, build your trading network, and watch your profits grow.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-delay-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/auth">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link to="/auth?mode=login">
                Sign In
              </Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold font-display">10K+</p>
              <p className="text-lg text-muted-foreground">Active Users</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-accent/20">
                <Wallet className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-2xl md:text-3xl font-bold font-display">₨5M+</p>
              <p className="text-lg text-muted-foreground">Total Paid Out</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold font-display">10%</p>
              <p className="text-lg text-muted-foreground">Referral Bonus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}